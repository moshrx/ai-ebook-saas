import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { getFontMeta, resolveFont } from '../lib/pdfFonts';

// Standard PDF fonts - no registration needed for built-in fonts

// Page size mapping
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
    // Cover Page
    coverPage: {
      backgroundColor: '#185FA5',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 60,
    },
    coverContent: {
      alignItems: 'center',
      textAlign: 'center',
      width: '100%',
    },
    coverLabel: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: 'rgba(255,255,255,0.7)',
      textTransform: 'uppercase',
      letterSpacing: 4,
      marginBottom: 30,
    },
    coverTitle: {
      fontFamily: headingFont,
      fontSize: 44,
      color: '#ffffff',
      marginBottom: 20,
      textAlign: 'center',
    },
    coverSubtitle: {
      fontFamily: bodyFont,
      fontSize: 16,
      color: 'rgba(255,255,255,0.85)',
      marginBottom: 50,
      textAlign: 'center',
    },
    coverAuthor: {
      fontFamily: bodyFont,
      fontSize: 14,
      color: '#ffffff',
    },
    coverLine: {
      width: 60,
      height: 3,
      backgroundColor: '#ffffff',
      marginVertical: 30,
    },
    // Table of Contents
    tocPage: {
      backgroundColor: '#ffffff',
      padding: 50,
      paddingTop: 60,
    },
    tocHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 40,
      paddingBottom: 20,
      borderBottomWidth: 2,
      borderBottomColor: '#e5e7eb',
    },
    tocTitle: {
      fontFamily: headingFont,
      fontSize: 28,
      color: '#185FA5',
    },
    tocContent: {
      marginTop: 20,
    },
    tocItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 18,
      paddingVertical: 12,
      paddingHorizontal: 16,
      backgroundColor: '#f8fafc',
      borderRadius: 4,
    },
    tocBadge: {
      backgroundColor: '#185FA5',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 4,
      marginRight: 16,
    },
    tocNumber: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#ffffff',
    },
    tocChapterTitle: {
      fontFamily: bodyFont,
      fontSize: 13,
      color: '#1f2937',
      flex: 1,
    },
    tocPageNum: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#6b7280',
    },
    // Chapter Page
    chapterPage: {
      backgroundColor: '#ffffff',
      padding: 50,
      paddingTop: 40,
    },
    chapterHeader: {
      marginBottom: 35,
      paddingTop: 20,
      borderTopWidth: 4,
      borderTopColor: '#185FA5',
    },
    chapterNumberBadge: {
      backgroundColor: '#185FA5',
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 4,
      alignSelf: 'flex-start',
      marginBottom: 16,
    },
    chapterNumber: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#ffffff',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    chapterTitle: {
      fontFamily: headingFont,
      fontSize: 28,
      color: '#1f2937',
    },
    section: {
      marginBottom: 28,
    },
    sectionTitle: {
      fontFamily: headingFont,
      fontSize: 15,
      color: '#185FA5',
      marginBottom: 14,
      paddingBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: '#e5e7eb',
    },
    paragraph: {
      fontFamily: bodyFont,
      fontSize: 11,
      color: '#374151',
      lineHeight: 1.7,
      marginBottom: 12,
      textAlign: 'justify',
    },
  });
};

const CleanBlueTemplate = ({ data, pageSize = 'A4', fontFamily = 'Helvetica' }) => {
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
  const formatTocNumber = (chapter, index) => {
    if (chapter?.chapterNumber <= 0) return '';
    return `${chapter?.chapterNumber || index + 1}`;
  };

  const safeData = {
    title: data?.title || 'Untitled',
    subtitle: data?.subtitle || '',
    author: data?.author || 'Unknown',
    chapters: data?.chapters || []
  };

  return (
    <Document>
      {/* Cover Page */}
      <Page size={pdfPageSize} style={styles.coverPage}>
        <View style={styles.coverContent}>
          <Text style={styles.coverLabel}>Professional Guide</Text>
          <Text style={styles.coverTitle}>{safeData.title}</Text>
          {safeData.subtitle && (
            <Text style={styles.coverSubtitle}>{safeData.subtitle}</Text>
          )}
          <View style={styles.coverLine} />
          <Text style={styles.coverAuthor}>{safeData.author}</Text>
        </View>
      </Page>

      {/* Table of Contents */}
      <Page size={pdfPageSize} style={styles.tocPage}>
        <View style={styles.tocHeader}>
          <Text style={styles.tocTitle}>Contents</Text>
        </View>
        <View style={styles.tocContent}>
          {safeData.chapters.map((chapter, index) => (
            <View key={index} style={styles.tocItem}>
              <View style={styles.tocBadge}>
                <Text style={styles.tocNumber}>{formatTocNumber(chapter, index)}</Text>
              </View>
              <Text style={styles.tocChapterTitle}>{chapter?.chapterTitle || `Chapter ${index + 1}`}</Text>
              <Text style={styles.tocPageNum}>{index + 3}</Text>
            </View>
          ))}
        </View>
      </Page>

      {/* Chapter Pages */}
      {safeData.chapters.map((chapter, chapterIndex) => (
        <Page key={chapterIndex} size={pdfPageSize} style={styles.chapterPage}>
          <View style={styles.chapterHeader}>
            <View style={styles.chapterNumberBadge}>
              {getChapterHeader(chapter, chapterIndex).label ? (
                <Text style={styles.chapterNumber}>{getChapterHeader(chapter, chapterIndex).label}</Text>
              ) : null}
            </View>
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

export default CleanBlueTemplate;
