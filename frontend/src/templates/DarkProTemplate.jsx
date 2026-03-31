import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { getFontMeta, resolveFont } from '../lib/pdfFonts';

// Standard PDF fonts - no registration needed for built-in fonts
// Available: Helvetica, Helvetica-Bold, Times-Roman, Times-Bold, Courier, Courier-Bold, Symbol, ZapfDingbats

// Page size mapping to react-pdf format
const getPageSize = (pageSize) => {
  if (typeof pageSize === 'string') {
    return pageSize; // 'A4', 'LETTER', etc.
  }
  // Custom dimensions as array [width, height] in points (1 inch = 72 points)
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
      backgroundColor: '#1a1a2e',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 60,
    },
    coverContent: {
      alignItems: 'center',
      textAlign: 'center',
    },
    accentLine: {
      width: 80,
      height: 4,
      backgroundColor: '#1D9E75',
      marginBottom: 40,
    },
    coverTitle: {
      fontFamily: headingFont,
      fontSize: 42,
      color: '#ffffff',
      marginBottom: 20,
      textAlign: 'center',
    },
    coverSubtitle: {
      fontFamily: bodyFont,
      fontSize: 18,
      color: '#9ca3af',
      marginBottom: 40,
      textAlign: 'center',
    },
    coverAuthor: {
      fontFamily: bodyFont,
      fontSize: 14,
      color: '#1D9E75',
      textTransform: 'uppercase',
      letterSpacing: 3,
    },
    // Table of Contents
    tocPage: {
      backgroundColor: '#1a1a2e',
      flexDirection: 'row',
    },
    tocSidebar: {
      width: '35%',
      backgroundColor: '#16162a',
      padding: 40,
      justifyContent: 'center',
    },
    tocSidebarTitle: {
      fontFamily: headingFont,
      fontSize: 28,
      color: '#ffffff',
      marginBottom: 10,
    },
    tocSidebarLine: {
      width: 40,
      height: 3,
      backgroundColor: '#1D9E75',
    },
    tocContent: {
      flex: 1,
      padding: 40,
      paddingTop: 60,
    },
    tocItem: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginBottom: 24,
    },
    tocNumber: {
      fontFamily: bodyFont,
      fontSize: 14,
      color: '#1D9E75',
      width: 35,
    },
    tocTitle: {
      fontFamily: bodyFont,
      fontSize: 13,
      color: '#d1d5db',
      flex: 1,
    },
    tocPageNum: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#6b7280',
    },
    // Chapter Page
    chapterPage: {
      backgroundColor: '#1a1a2e',
      padding: 0,
    },
    chapterHeader: {
      backgroundColor: '#16162a',
      padding: 40,
      paddingTop: 50,
      paddingBottom: 30,
      borderBottomWidth: 3,
      borderBottomColor: '#1D9E75',
    },
    chapterNumber: {
      fontFamily: bodyFont,
      fontSize: 14,
      color: '#1D9E75',
      textTransform: 'uppercase',
      letterSpacing: 3,
      marginBottom: 12,
    },
    chapterTitle: {
      fontFamily: headingFont,
      fontSize: 32,
      color: '#ffffff',
    },
    chapterBody: {
      padding: 40,
      paddingTop: 30,
    },
    sectionTitle: {
      fontFamily: headingFont,
      fontSize: 20,
      color: '#ffffff',
      marginTop: 28,
      marginBottom: 16,
    },
    paragraph: {
      fontFamily: bodyFont,
      fontSize: 11,
      color: '#d1d5db',
      lineHeight: 1.7,
      marginBottom: 14,
      textAlign: 'justify',
    },
  });
};

const DarkProTemplate = ({ data, pageSize = 'A4', fontFamily = 'Helvetica' }) => {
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
    const num = chapter?.chapterNumber || index + 1;
    return String(num).padStart(2, '0');
  };
  
  // Calculate approximate page numbers for TOC
  const getChapterPageNumber = (chapterIndex) => {
    return 3 + chapterIndex * 2;
  };

  // Ensure data is valid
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
          <View style={styles.accentLine} />
          <Text style={styles.coverTitle}>{safeData.title}</Text>
          {safeData.subtitle && (
            <Text style={styles.coverSubtitle}>{safeData.subtitle}</Text>
          )}
          <Text style={styles.coverAuthor}>by {safeData.author}</Text>
        </View>
      </Page>

      {/* Table of Contents */}
      <Page size={pdfPageSize} style={styles.tocPage}>
        <View style={styles.tocSidebar}>
          <Text style={styles.tocSidebarTitle}>Contents</Text>
          <View style={styles.tocSidebarLine} />
        </View>
        <View style={styles.tocContent}>
          {safeData.chapters.map((chapter, index) => (
            <View key={index} style={styles.tocItem}>
              <Text style={styles.tocNumber}>{formatTocNumber(chapter, index)}</Text>
              <Text style={styles.tocTitle}>{chapter?.chapterTitle || `Chapter ${index + 1}`}</Text>
              <Text style={styles.tocPageNum}>{getChapterPageNumber(index)}</Text>
            </View>
          ))}
        </View>
      </Page>

      {/* Chapter Pages */}
      {safeData.chapters.map((chapter, chapterIndex) => (
        <Page key={chapterIndex} size={pdfPageSize} style={styles.chapterPage}>
          <View style={styles.chapterHeader}>
            {getChapterHeader(chapter, chapterIndex).label ? (
              <Text style={styles.chapterNumber}>{getChapterHeader(chapter, chapterIndex).label}</Text>
            ) : null}
            <Text style={styles.chapterTitle}>{getChapterHeader(chapter, chapterIndex).title}</Text>
          </View>
          <View style={styles.chapterBody}>
            {chapter?.sections?.map((section, sectionIndex) => (
              <View key={sectionIndex}>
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
          </View>
        </Page>
      ))}
    </Document>
  );
};

export default DarkProTemplate;
