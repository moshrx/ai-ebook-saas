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
      return res.json(mockResult);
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

    const result = await model.generateContent(prompt);
    const content = result.response.text();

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

    res.json(parsedData);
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
  // Simple heuristic parsing
  const lines = text.split('\n').filter(line => line.trim());
  
  // Try to extract title from first line
  const title = lines[0]?.trim() || 'Untitled Document';
  
  // Simple chapter detection (look for "Chapter" or numbers)
  const chapters = [];
  let currentChapter = null;
  let chapterNum = 0;
  
  lines.slice(1).forEach(line => {
    const trimmed = line.trim();
    
    // Detect chapter headers
    if (/^(Chapter\s+\d+|\d+\.|CHAPTER\s+\d+)/i.test(trimmed) || 
        (trimmed.length < 100 && trimmed.endsWith(':')) ||
        (trimmed.length > 0 && trimmed.length < 80 && /^[A-Z]/.test(trimmed) && !trimmed.endsWith('.'))) {
      
      if (currentChapter) {
        chapters.push(currentChapter);
      }
      
      chapterNum++;
      currentChapter = {
        chapterNumber: chapterNum,
        chapterTitle: trimmed.replace(/^(Chapter\s+\d+[\s:\-]+|\d+[\.\s]+)/i, '').replace(/:$/, ''),
        sections: [{
          sectionTitle: null,
          content: ''
        }]
      };
    } else if (currentChapter) {
      // Add content to current chapter
      const lastSection = currentChapter.sections[currentChapter.sections.length - 1];
      if (lastSection.content) {
        lastSection.content += '\n\n' + trimmed;
      } else {
        lastSection.content = trimmed;
      }
    }
  });
  
  if (currentChapter) {
    chapters.push(currentChapter);
  }
  
  // If no chapters detected, create a single chapter with all content
  if (chapters.length === 0) {
    chapters.push({
      chapterNumber: 1,
      chapterTitle: 'Main Content',
      sections: [{
        sectionTitle: null,
        content: text
      }]
    });
  }
  
  return {
    title,
    subtitle: '',
    author: 'Unknown',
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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Gemini API Key configured: ${process.env.GEMINI_API_KEY ? 'Yes' : 'No (using mock parser)'}`);
});
