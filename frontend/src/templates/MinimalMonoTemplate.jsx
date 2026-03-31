import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { getFontMeta, resolveFont } from '../lib/pdfFonts';

// Standard PDF fonts - no registration needed for built-in fonts

const getPageSize = (pageSize) => {
  if (typeof pageSize === 'string') {
    return pageSize;
  }
  const width = pageSize.width.includes('mm')
    ? parseInt(pageSize.width) * 2.83465
    : parseInt(pageSize.width) * 72;
  const height = pageSize.height.includes('mm')
    ? parseInt(pageSize.height) * 2.83465
    : parseInt(pageSize.height) * 72;
  return [width, height];
};

const createStyles = (fontFamily) => {
  // Resolve font variants for reliable bold/italic rendering
  const fontMeta = getFontMeta(fontFamily);
  const headingFont = resolveFont(fontFamily, { bold: true, italic: fontMeta.italic });
  const bodyFont = resolveFont(fontFamily, { bold: fontMeta.bold, italic: fontMeta.italic });
  
  return StyleSheet.create({
    coverPage: {
      backgroundColor: '#ffffff',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 70,
    },
    coverFrame: {
      width: '100%',
      borderWidth: 1,
      borderColor: '#111827',
      padding: 50,
    },
    coverLabel: {
      fontFamily: bodyFont,
      fontSize: 10,
      letterSpacing: 3,
      color: '#6b7280',
      marginBottom: 24,
      textTransform: 'uppercase',
    },
    coverTitle: {
      fontFamily: headingFont,
      fontSize: 36,
      color: '#111827',
      marginBottom: 16,
      textAlign: 'center',
    },
    coverSubtitle: {
      fontFamily: bodyFont,
      fontSize: 14,
      color: '#4b5563',
      textAlign: 'center',
      marginBottom: 28,
    },
    coverAuthor: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#111827',
      textTransform: 'uppercase',
      letterSpacing: 2,
    },
    tocPage: {
      backgroundColor: '#ffffff',
      padding: 60,
      paddingTop: 70,
    },
    tocTitle: {
      fontFamily: headingFont,
      fontSize: 20,
      color: '#111827',
      marginBottom: 24,
      textTransform: 'uppercase',
      letterSpacing: 2,
    },
    tocItem: {
      flexDirection: 'row',
      alignItems: 'baseline',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#e5e7eb',
    },
    tocNumber: {
      fontFamily: bodyFont,
      fontSize: 11,
      color: '#6b7280',
      width: 30,
    },
    tocChapterTitle: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#111827',
      flex: 1,
    },
    tocPageNum: {
      fontFamily: bodyFont,
      fontSize: 11,
      color: '#6b7280',
    },
    chapterPage: {
      backgroundColor: '#ffffff',
      padding: 60,
    },
    chapterHeader: {
      marginBottom: 30,
    },
    chapterNumber: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#6b7280',
      textTransform: 'uppercase',
      letterSpacing: 3,
      marginBottom: 8,
    },
    chapterTitle: {
      fontFamily: headingFont,
      fontSize: 26,
      color: '#111827',
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontFamily: headingFont,
      fontSize: 14,
      color: '#111827',
      marginBottom: 10,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    paragraph: {
      fontFamily: bodyFont,
      fontSize: 11,
      color: '#374151',
      lineHeight: 1.7,
      marginBottom: 12,
      textAlign: 'left',
    },
  });
};

const MinimalMonoTemplate = ({ data, pageSize = 'A4', fontFamily = 'Courier' }) => {
  const styles = createStyles(fontFamily);
  const pdfPageSize = getPageSize(pageSize);
  const getChapterHeader = (chapter, index) => {
    if (chapter?.chapterNumber <= 0) {
      return { label: '', title: chapter?.chapterTitle || `Chapter ${index + 1}` };
    }
    return {
      label: `Chapter ${chapter?.chapterNumber || index + 1}`,
      title: chapter?.chapterTitle || `Chapter ${index + 1}`
    };
  };

  const safeData = {
    title: data?.title || 'Untitled',
    subtitle: data?.subtitle || '',
    author: data?.author || 'Unknown',
    chapters: data?.chapters || []
  };

  return (
    <Document>
      <Page size={pdfPageSize} style={styles.coverPage}>
        <View style={styles.coverFrame}>
          <Text style={styles.coverLabel}>Minimal Mono Edition</Text>
          <Text style={styles.coverTitle}>{safeData.title}</Text>
          {safeData.subtitle && (
            <Text style={styles.coverSubtitle}>{safeData.subtitle}</Text>
          )}
          <Text style={styles.coverAuthor}>by {safeData.author}</Text>
        </View>
      </Page>

      <Page size={pdfPageSize} style={styles.tocPage}>
        <Text style={styles.tocTitle}>Contents</Text>
        {safeData.chapters.map((chapter, index) => (
          <View key={index} style={styles.tocItem}>
            <Text style={styles.tocNumber}>
              {chapter?.chapterNumber > 0 ? String(chapter?.chapterNumber || index + 1).padStart(2, '0') : ''}
            </Text>
            <Text style={styles.tocChapterTitle}>{chapter?.chapterTitle || `Chapter ${index + 1}`}</Text>
            <Text style={styles.tocPageNum}>{index + 3}</Text>
          </View>
        ))}
      </Page>

      {safeData.chapters.map((chapter, chapterIndex) => (
        <Page key={chapterIndex} size={pdfPageSize} style={styles.chapterPage}>
          <View style={styles.chapterHeader}>
            {getChapterHeader(chapter, chapterIndex).label ? (
              <Text style={styles.chapterNumber}>{getChapterHeader(chapter, chapterIndex).label}</Text>
            ) : null}
            <Text style={styles.chapterTitle}>{getChapterHeader(chapter, chapterIndex).title}</Text>
          </View>
          {chapter?.sections?.map((section, sectionIndex) => (
            <View key={sectionIndex} style={styles.section}>
              {section?.sectionTitle && (
                <Text style={styles.sectionTitle}>{section.sectionTitle}</Text>
              )}
              {section?.content?.split('\n\n').map((paragraph, pIndex) => (
                <Text key={pIndex} style={styles.paragraph}>
                  {paragraph}
                </Text>
              ))}
            </View>
          ))}
        </Page>
      ))}
    </Document>
  );
};

export default MinimalMonoTemplate;
