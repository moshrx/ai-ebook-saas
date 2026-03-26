const express = require('express');
const cors = require('cors');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'text/plain', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, TXT, and DOCX files are allowed.'));
    }
  }
});

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const normalizeBookData = (data, originalText = '') => {
  const sourceText = typeof originalText === 'string' ? originalText : '';
  const fallbackTitle = sourceText.split('\n')[0]?.trim() || 'Untitled Document';

  const safeChapters = Array.isArray(data?.chapters) ? data.chapters : [];
  const normalizedChapters = safeChapters
    .map((chapter, index) => {
      const safeSections = Array.isArray(chapter?.sections) ? chapter.sections : [];
      const normalizedSections = safeSections
        .map((section) => ({
          sectionTitle: section?.sectionTitle ? String(section.sectionTitle) : null,
          content: section?.content ? String(section.content) : ''
        }))
        .filter((section) => section.content.trim().length > 0 || section.sectionTitle);

      return {
        chapterNumber: Number.isFinite(chapter?.chapterNumber)
          ? chapter.chapterNumber
          : index + 1,
        chapterTitle: chapter?.chapterTitle
          ? String(chapter.chapterTitle)
          : `Chapter ${index + 1}`,
        sections: normalizedSections
      };
    })
    .filter((chapter) => chapter.sections.length > 0);

  const chaptersFinal =
    normalizedChapters.length > 0
      ? normalizedChapters
      : [{
          chapterNumber: 1,
          chapterTitle: 'Main Content',
          sections: [{
            sectionTitle: null,
            content: sourceText
          }]
        }];

  return {
    title: data?.title ? String(data.title) : fallbackTitle,
    subtitle: data?.subtitle ? String(data.subtitle) : '',
    author: data?.author ? String(data.author) : 'Unknown',
    chapters: chaptersFinal
  };
};

// Parse text using Gemini API
app.post('/api/parse', async (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      // Fallback to mock parsing if no API key
      console.log('No Gemini API key found, using mock parser');
      const mockResult = mockParseText(text);
      return res.json(normalizeBookData(mockResult, text));
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `You are a document structure parser. Extract the structure of the provided text and return ONLY valid JSON, no markdown, no explanation.

Parse this text into a structured ebook JSON with this exact format:
{
  "title": string,
  "subtitle": string (optional),
  "author": string (default "Unknown"),
  "chapters": [
    {
      "chapterNumber": number,
      "chapterTitle": string,
      "sections": [
        {
          "sectionTitle": string (optional),
          "content": string
        }
      ]
    }
  ]
}

Rules:
- Extract the main title from the first line or prominent heading
- Identify chapters by looking for "Chapter X" patterns or major headings
- Split content into logical sections within each chapter
- If no clear structure exists, create a single chapter with all content
- Ensure all JSON is properly escaped

Text to parse:
${text.substring(0, 30000)}`; // Limit text length for Gemini

    let content = '';
    try {
      const result = await model.generateContent(prompt);
      content = result.response.text();
    } catch (genError) {
      console.error('Gemini API error, falling back to mock parser:', genError?.message || genError);
      const fallback = normalizeBookData(mockParseText(text), text);
      return res.json(fallback);
    }

    // Parse the response
    let parsedData;
    try {
      // Try to extract JSON if wrapped in code blocks
      const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/) || 
                        content.match(/```\n?([\s\S]*?)\n?```/) ||
                        [null, content];
      parsedData = JSON.parse(jsonMatch[1] || content);
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', parseError);
      console.log('Raw response:', content.substring(0, 500));
      // Fallback to mock parser
      parsedData = mockParseText(text);
    }

    res.json(normalizeBookData(parsedData, text));
  } catch (error) {
    console.error('Error parsing text:', error);
    res.status(500).json({ 
      error: 'Failed to parse text',
      message: error.message 
    });
  }
});

// Upload and extract text from file
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const fileExtension = path.extname(req.file.originalname).toLowerCase();
    let extractedText = '';

    try {
      if (fileExtension === '.pdf') {
        const dataBuffer = fs.readFileSync(filePath);
        const pdfData = await pdfParse(dataBuffer);
        extractedText = pdfData.text;
      } else if (fileExtension === '.docx') {
        const result = await mammoth.extractRawText({ path: filePath });
        extractedText = result.value;
      } else if (fileExtension === '.txt') {
        extractedText = fs.readFileSync(filePath, 'utf-8');
      } else {
        throw new Error('Unsupported file type');
      }
    } finally {
      // Clean up uploaded file
      try {
        fs.unlinkSync(filePath);
      } catch (e) {
        console.error('Failed to delete uploaded file:', e);
      }
    }

    // Trim and clean the text
    extractedText = extractedText.trim();
    
    if (!extractedText) {
      return res.status(400).json({ error: 'No text could be extracted from the file' });
    }

    res.json({ text: extractedText });
  } catch (error) {
    console.error('Error processing file:', error);
    res.status(500).json({ 
      error: 'Failed to process file',
      message: error.message 
    });
  }
});

// Lead capture endpoint
app.post('/api/leads', (req, res) => {
  const { email, source, title } = req.body || {};
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

  if (!isValidEmail) {
    return res.status(400).json({ error: 'Valid email is required.' });
  }

  const lead = {
    email: normalizedEmail,
    source: String(source || 'unknown'),
    title: String(title || ''),
    timestamp: new Date().toISOString()
  };

  try {
    const leadsPath = path.join(__dirname, 'leads.jsonl');
    fs.appendFileSync(leadsPath, JSON.stringify(lead) + '\n');

    const csvPath = path.join(__dirname, 'leads.csv');
    if (!fs.existsSync(csvPath)) {
      fs.writeFileSync(csvPath, 'email,source,title,timestamp\n');
    }
    const escapeCsv = (value) => {
      const safe = String(value ?? '');
      if (/[",\n]/.test(safe)) {
        return `"${safe.replace(/"/g, '""')}"`;
      }
      return safe;
    };
    const row = [
      escapeCsv(lead.email),
      escapeCsv(lead.source),
      escapeCsv(lead.title),
      escapeCsv(lead.timestamp)
    ].join(',') + '\n';
    fs.appendFileSync(csvPath, row);
  } catch (err) {
    console.error('Failed to write lead:', err);
    return res.status(500).json({ error: 'Failed to save lead.' });
  }

  return res.json({ status: 'ok' });
});

// Export leads as CSV (protected by passkey)
app.get('/api/leads/export', (req, res) => {
  const passkey = String(req.query.passkey || '');
  if (!process.env.LEADS_PASSKEY || passkey !== process.env.LEADS_PASSKEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const csvPath = path.join(__dirname, 'leads.csv');
  if (!fs.existsSync(csvPath)) {
    return res.status(404).json({ error: 'No leads found' });
  }

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=\"leads.csv\"');
  return fs.createReadStream(csvPath).pipe(res);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    aiConfigured: !!process.env.GEMINI_API_KEY
  });
});

// Mock parser for testing without API key
function mockParseText(text) {
  const rawLines = String(text || '').split(/\r?\n/);
  const trimmedLines = rawLines.map((line) => line.trim());
  const normalizeLine = (line) => line.replace(/\s+/g, ' ').trim();
  const compactLine = (line) => line.replace(/\s+/g, '').trim();

  const isHeading = (line) => {
    if (!line) return false;
    const compact = compactLine(line);
    if (compact === 'BYUNKNOWN') return false;
    if (/^chapter\d+$/i.test(compact)) return false;
    if (line.length > 120) return false;
    if (/^chapter\s+\d+/i.test(line)) return false;
    if (/^contents$/i.test(line)) return false;
    if (/^by\s+/i.test(line)) return false;
    if (/^[\d\.\-]+$/.test(line)) return false;
    if (line.endsWith('.')) return false;
    return true;
  };

  const isSectionHeading = (line) => {
    if (!line) return false;
    const compact = compactLine(line);
    if (compact === 'BYUNKNOWN') return false;
    if (/^chapter\d+$/i.test(compact)) return false;
    if (line.length > 90) return false;
    if (/^chapter\s+\d+/i.test(line)) return false;
    if (/^(by|contents)$/i.test(line)) return false;
    if (/^[\-\u2022]/.test(line)) return false;
    if (line.endsWith('.')) return false;
    const wordCount = line.split(/\s+/).filter(Boolean).length;
    if (wordCount > 8) return false;
    return true;
  };

  let title = '';
  let subtitle = '';
  let author = 'Unknown';
  let titleFromLabel = false;
  let subtitleFromLabel = false;
  const headerLineIndexes = new Set();

  const headerScanLimit = Math.min(trimmedLines.length, 12);
  for (let i = 0; i < headerScanLimit; i++) {
    const line = normalizeLine(trimmedLines[i]);
    const compact = compactLine(trimmedLines[i]);
    if (!line) continue;
    if (compact === 'BYUNKNOWN') continue;

    const titleMatch = line.match(/^title\s*:\s*(.+)$/i);
    if (titleMatch && !title) {
      title = titleMatch[1].trim();
      titleFromLabel = true;
      headerLineIndexes.add(i);
      continue;
    }

    const subtitleMatch = line.match(/^subtitle\s*:\s*(.+)$/i);
    if (subtitleMatch && !subtitle) {
      subtitle = subtitleMatch[1].trim();
      subtitleFromLabel = true;
      headerLineIndexes.add(i);
      continue;
    }

    const authorMatch = line.match(/^author\s*:\s*(.+)$/i);
    if (authorMatch) {
      const candidate = authorMatch[1].trim();
      if (candidate.length >= 2) {
        author = candidate;
        headerLineIndexes.add(i);
      }
      continue;
    }

    if (/^by\s+/i.test(line)) {
      const candidate = line.replace(/^by\s+/i, '').trim();
      if (candidate.length >= 2) {
        author = candidate;
        headerLineIndexes.add(i);
      }
      continue;
    }

    if (!title && isHeading(line)) {
      title = line;
      headerLineIndexes.add(i);
      continue;
    }

    if (!titleFromLabel && title && !subtitle && isHeading(line)) {
      subtitle = line;
      headerLineIndexes.add(i);
      continue;
    }
  }

  const firstChapterIndex = trimmedLines.findIndex((line) => {
    const normalized = normalizeLine(line);
    if (!normalized) return false;
    if (/^chapter\s*\d+\s*[:\-]\s*\S+/i.test(normalized)) return true;
    return false;
  });

  if (author === 'Unknown') {
    for (let i = 0; i < trimmedLines.length; i++) {
      if (firstChapterIndex !== -1 && i >= firstChapterIndex) break;
      const line = normalizeLine(trimmedLines[i]);
      const compact = compactLine(trimmedLines[i]);
      if (compact === 'BYUNKNOWN') continue;
      const authorMatch = line.match(/^author\s*:\s*(.+)$/i);
      if (authorMatch) {
        const candidate = authorMatch[1].trim();
        if (candidate.length >= 2) {
          author = candidate;
          headerLineIndexes.add(i);
          break;
        }
      }
      if (/^by\s+/i.test(line)) {
        const candidate = line.replace(/^by\s+/i, '').trim();
        if (candidate.length >= 2) {
          author = candidate;
          headerLineIndexes.add(i);
        }
        break;
      }
    }
  }

  if (!titleFromLabel && title && subtitle) {
    const titleEndsWithJoiner = /\b(to|of|the|a|an|and|for|in|on|with)$/i.test(title);
    const subtitleWordCount = subtitle.split(/\s+/).length;
    if (titleEndsWithJoiner && subtitleWordCount <= 3) {
      title = `${title} ${subtitle}`.trim();
      subtitle = '';

      for (let i = 0; i < trimmedLines.length; i++) {
        if (firstChapterIndex !== -1 && i >= firstChapterIndex) break;
        if (headerLineIndexes.has(i)) continue;
        const line = normalizeLine(trimmedLines[i]);
        if (compactLine(line) === 'BYUNKNOWN') continue;
        if (isHeading(line) && !/^main content$/i.test(line)) {
          if (line.toLowerCase() === title.toLowerCase()) continue;
          subtitle = line;
          headerLineIndexes.add(i);
          break;
        }
      }
    }
  }

  if (!subtitleFromLabel && !titleFromLabel && (!subtitle || /^main content$/i.test(subtitle))) {
    let candidate = '';
    for (let i = 0; i < trimmedLines.length; i++) {
      if (firstChapterIndex !== -1 && i >= firstChapterIndex) break;
      if (headerLineIndexes.has(i)) continue;
      const line = normalizeLine(trimmedLines[i]);
      if (!line) continue;
      if (compactLine(line) === 'BYUNKNOWN') continue;
      if (!isHeading(line)) continue;
      if (/^main content$/i.test(line)) continue;
      if (line.toLowerCase() === title.toLowerCase()) continue;
      if (!candidate) candidate = line;
      if (line.split(/\s+/).length >= 4) {
        candidate = line;
        break;
      }
    }
    if (candidate) {
      subtitle = candidate;
    }
  }

  if (subtitle && subtitle.trim().toLowerCase() === title.trim().toLowerCase()) {
    subtitle = '';
  }

  if (!title) {
    const firstNonEmpty = trimmedLines.find((line) => line.length > 0);
    title = firstNonEmpty || 'Untitled Document';
  }

  const chapters = [];
  let currentChapter = null;
  let currentSection = null;
  let chapterNum = 0;

  const startChapter = (num, chapterTitle) => {
    if (currentChapter && currentSection && currentSection.content.trim()) {
      currentChapter.sections.push(currentSection);
    }
    if (currentChapter) {
      chapters.push(currentChapter);
    }
    currentChapter = {
      chapterNumber: num,
      chapterTitle: chapterTitle || `Chapter ${num}`,
      sections: []
    };
    currentSection = null;
  };

  const ensureChapter = () => {
    if (!currentChapter) {
      chapterNum += 1;
      currentChapter = {
        chapterNumber: chapterNum,
        chapterTitle: 'Main Content',
        sections: []
      };
    }
  };

  const startSection = (sectionTitle = null) => {
    if (currentSection && currentSection.content.trim()) {
      currentChapter.sections.push(currentSection);
    }
    currentSection = {
      sectionTitle,
      content: ''
    };
  };

  let seenContents = false;
  let seenFirstChapter = false;

  for (let i = 0; i < rawLines.length; i++) {
    if (headerLineIndexes.has(i)) continue;

    const rawLine = rawLines[i];
    const line = normalizeLine(rawLine);
    const compact = compactLine(rawLine);

    if (!line) {
      if (currentSection && currentSection.content.trim()) {
        currentSection.content += '\n\n';
      }
      continue;
    }

    if (/^contents$/i.test(line)) {
      seenContents = true;
      continue;
    }

    if (/^byunknown$/i.test(compact)) {
      continue;
    }

    if (/^\d+$/.test(compact)) {
      if (seenContents && !seenFirstChapter) continue;
    }

    const chapterMatch = line.match(/^chapter\s*(\d+)\s*[:\-]?\s*(.*)$/i);
    const compactChapterMatch = chapterMatch ? null : compact.match(/^chapter(\d+)(.*)$/i);
    if (chapterMatch) {
      const num = parseInt(chapterMatch[1], 10) || (chapterNum + 1);
      chapterNum = num;
      const chapterTitle = (chapterMatch[2] || '').replace(/^\W+/, '').trim();
      if (seenContents && !seenFirstChapter && !chapterTitle) {
        continue;
      }
      startChapter(num, chapterTitle || `Chapter ${num}`);
      seenFirstChapter = true;
      continue;
    }
    if (compactChapterMatch) {
      const num = parseInt(compactChapterMatch[1], 10) || (chapterNum + 1);
      chapterNum = num;
      if (seenContents && !seenFirstChapter) {
        continue;
      }
      startChapter(num, `Chapter ${num}`);
      seenFirstChapter = true;
      continue;
    }

    if (seenContents && !seenFirstChapter) {
      if (line.length < 60) continue;
    }

    if (!currentChapter && !seenFirstChapter && /^(introduction|foreword|preface|prologue)$/i.test(line)) {
      startChapter(0, line);
      seenFirstChapter = true;
      continue;
    }

    if (!currentChapter && !seenFirstChapter && isSectionHeading(line) && !/^main content$/i.test(line)) {
      chapterNum += 1;
      startChapter(chapterNum, line);
      seenFirstChapter = true;
      continue;
    }

    ensureChapter();

    if (isSectionHeading(line)) {
      startSection(line);
      continue;
    }

    if (!currentSection) {
      startSection(null);
    }

    if (currentSection.content.endsWith('\n\n') || currentSection.content.length === 0) {
      currentSection.content += line;
    } else if (/^[\-\u2022]/.test(line)) {
      currentSection.content += `\n${line}`;
    } else {
      currentSection.content += ` ${line}`;
    }
  }

  if (currentChapter) {
    if (currentSection && currentSection.content.trim()) {
      currentChapter.sections.push(currentSection);
    }
    chapters.push(currentChapter);
  }

  if (chapters.length === 0) {
    chapters.push({
      chapterNumber: 1,
      chapterTitle: 'Main Content',
      sections: [{
        sectionTitle: null,
        content: String(text || '')
      }]
    });
  }

  return {
    title,
    subtitle,
    author,
    chapters
  };
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Gemini API Key configured: ${process.env.GEMINI_API_KEY ? 'Yes' : 'No (using mock parser)'}`);
  });
}

module.exports = { app, normalizeBookData, mockParseText };
