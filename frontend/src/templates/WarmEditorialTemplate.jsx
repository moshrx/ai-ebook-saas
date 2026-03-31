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
  const italicBodyFont = resolveFont(fontFamily, { bold: fontMeta.bold, italic: true });
  
  return StyleSheet.create({
    // Cover Page
    coverPage: {
      backgroundColor: '#FAF7F0',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 60,
    },
    coverContent: {
      alignItems: 'center',
      textAlign: 'center',
      borderWidth: 2,
      borderColor: '#3D2B1F',
      padding: 60,
      width: '100%',
    },
    coverDecorative: {
      width: 60,
      height: 2,
      backgroundColor: '#FAC775',
      marginBottom: 30,
    },
    coverTitle: {
      fontFamily: headingFont,
      fontSize: 40,
      color: '#3D2B1F',
      marginBottom: 20,
      textAlign: 'center',
    },
    coverSubtitle: {
      fontFamily: italicBodyFont,
      fontSize: 16,
      color: '#6b5b4f',
      marginBottom: 40,
      textAlign: 'center',
    },
    coverAuthor: {
      fontFamily: bodyFont,
      fontSize: 13,
      color: '#3D2B1F',
      textTransform: 'uppercase',
      letterSpacing: 4,
    },
    // Table of Contents
    tocPage: {
      backgroundColor: '#FAF7F0',
      padding: 60,
      paddingTop: 80,
    },
    tocHeader: {
      alignItems: 'center',
      marginBottom: 50,
    },
    tocTitle: {
      fontFamily: headingFont,
      fontSize: 24,
      color: '#3D2B1F',
      marginBottom: 12,
    },
    tocLine: {
      width: 50,
      height: 2,
      backgroundColor: '#FAC775',
    },
    tocItem: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginBottom: 20,
      paddingBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: '#e5ddd0',
      borderStyle: 'dotted',
    },
    tocNumber: {
      fontFamily: headingFont,
      fontSize: 13,
      color: '#FAC775',
      width: 30,
    },
    tocChapterTitle: {
      fontFamily: bodyFont,
      fontSize: 13,
      color: '#3D2B1F',
      flex: 1,
    },
    tocPageNum: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#6b5b4f',
    },
    // Chapter Page
    chapterPage: {
      backgroundColor: '#FAF7F0',
      padding: 60,
      paddingTop: 50,
    },
    chapterHeader: {
      marginBottom: 40,
      paddingBottom: 25,
      borderBottomWidth: 1,
      borderBottomColor: '#FAC775',
    },
    chapterNumber: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#FAC775',
      textTransform: 'uppercase',
      letterSpacing: 3,
      marginBottom: 10,
    },
    chapterTitle: {
      fontFamily: headingFont,
      fontSize: 30,
      color: '#3D2B1F',
    },
    section: {
      marginBottom: 30,
    },
    sectionTitle: {
      fontFamily: headingFont,
      fontSize: 18,
      color: '#3D2B1F',
      marginBottom: 16,
      paddingLeft: 15,
      borderLeftWidth: 3,
      borderLeftColor: '#FAC775',
    },
    paragraph: {
      fontFamily: bodyFont,
      fontSize: 11,
      color: '#4a4039',
      lineHeight: 1.8,
      marginBottom: 14,
      textAlign: 'justify',
    },
    sectionDivider: {
      alignItems: 'center',
      marginVertical: 30,
    },
    dividerLine: {
      width: 40,
      height: 1,
      backgroundColor: '#FAC775',
    },
    dividerDiamond: {
      width: 6,
      height: 6,
      backgroundColor: '#FAC775',
      marginVertical: 6,
    },
  });
};

const WarmEditorialTemplate = ({ data, pageSize = 'A4', fontFamily = 'Helvetica' }) => {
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
    return `${chapter?.chapterNumber || index + 1}.`;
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
          <View style={styles.coverDecorative} />
          <Text style={styles.coverTitle}>{safeData.title}</Text>
          {safeData.subtitle && (
            <Text style={styles.coverSubtitle}>{safeData.subtitle}</Text>
          )}
          <View style={styles.coverDecorative} />
          <Text style={styles.coverAuthor}>{safeData.author}</Text>
        </View>
      </Page>

      {/* Table of Contents */}
      <Page size={pdfPageSize} style={styles.tocPage}>
        <View style={styles.tocHeader}>
          <Text style={styles.tocTitle}>Table of Contents</Text>
          <View style={styles.tocLine} />
        </View>
        {safeData.chapters.map((chapter, index) => (
          <View key={index} style={styles.tocItem}>
            <Text style={styles.tocNumber}>{formatTocNumber(chapter, index)}</Text>
            <Text style={styles.tocChapterTitle}>{chapter?.chapterTitle || `Chapter ${index + 1}`}</Text>
            <Text style={styles.tocPageNum}>{index + 3}</Text>
          </View>
        ))}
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
              {sectionIndex < (chapter?.sections?.length || 0) - 1 && (
                <View style={styles.sectionDivider}>
                  <View style={styles.dividerLine} />
                  <View style={styles.dividerDiamond} />
                  <View style={styles.dividerLine} />
                </View>
              )}
            </View>
          ))}
        </Page>
      ))}
    </Document>
  );
};

export default WarmEditorialTemplate;
