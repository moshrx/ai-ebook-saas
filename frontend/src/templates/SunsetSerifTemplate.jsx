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
  const italicBodyFont = resolveFont(fontFamily, { bold: fontMeta.bold, italic: true });
  
  return StyleSheet.create({
    coverPage: {
      backgroundColor: '#fff7ed',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 70,
    },
    coverBadge: {
      paddingHorizontal: 18,
      paddingVertical: 6,
      borderRadius: 20,
      backgroundColor: '#fed7aa',
      marginBottom: 24,
    },
    coverBadgeText: {
      fontFamily: bodyFont,
      fontSize: 10,
      color: '#9a3412',
      letterSpacing: 2,
      textTransform: 'uppercase',
    },
    coverTitle: {
      fontFamily: headingFont,
      fontSize: 40,
      color: '#7c2d12',
      marginBottom: 16,
      textAlign: 'center',
    },
    coverSubtitle: {
      fontFamily: italicBodyFont,
      fontSize: 15,
      color: '#9a3412',
      marginBottom: 30,
      textAlign: 'center',
    },
    coverLine: {
      width: 80,
      height: 2,
      backgroundColor: '#fb923c',
      marginBottom: 20,
    },
    coverAuthor: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#7c2d12',
      textTransform: 'uppercase',
      letterSpacing: 3,
    },
    tocPage: {
      backgroundColor: '#fff7ed',
      padding: 60,
      paddingTop: 70,
    },
    tocHeader: {
      marginBottom: 30,
    },
    tocTitle: {
      fontFamily: headingFont,
      fontSize: 24,
      color: '#7c2d12',
    },
    tocItem: {
      flexDirection: 'row',
      alignItems: 'baseline',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#fde0c7',
    },
    tocNumber: {
      fontFamily: headingFont,
      fontSize: 13,
      color: '#fb923c',
      width: 30,
    },
    tocChapterTitle: {
      fontFamily: bodyFont,
      fontSize: 13,
      color: '#7c2d12',
      flex: 1,
    },
    tocPageNum: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#9a3412',
    },
    chapterPage: {
      backgroundColor: '#fff7ed',
      padding: 60,
    },
    chapterHeader: {
      marginBottom: 30,
      paddingBottom: 16,
      borderBottomWidth: 2,
      borderBottomColor: '#fed7aa',
    },
    chapterNumber: {
      fontFamily: bodyFont,
      fontSize: 12,
      color: '#fb923c',
      textTransform: 'uppercase',
      letterSpacing: 3,
      marginBottom: 10,
    },
    chapterTitle: {
      fontFamily: headingFont,
      fontSize: 30,
      color: '#7c2d12',
    },
    section: {
      marginBottom: 26,
    },
    sectionTitle: {
      fontFamily: headingFont,
      fontSize: 17,
      color: '#7c2d12',
      marginBottom: 12,
    },
    paragraph: {
      fontFamily: bodyFont,
      fontSize: 11,
      color: '#7c2d12',
      lineHeight: 1.7,
      marginBottom: 12,
      textAlign: 'justify',
    },
  });
};

const SunsetSerifTemplate = ({ data, pageSize = 'A4', fontFamily = 'Times-Roman' }) => {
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
        <View style={styles.coverBadge}>
          <Text style={styles.coverBadgeText}>Sunset Serif</Text>
        </View>
        <Text style={styles.coverTitle}>{safeData.title}</Text>
        {safeData.subtitle && (
          <Text style={styles.coverSubtitle}>{safeData.subtitle}</Text>
        )}
        <View style={styles.coverLine} />
        <Text style={styles.coverAuthor}>{safeData.author}</Text>
      </Page>

      <Page size={pdfPageSize} style={styles.tocPage}>
        <View style={styles.tocHeader}>
          <Text style={styles.tocTitle}>Table of Contents</Text>
        </View>
        {safeData.chapters.map((chapter, index) => (
          <View key={index} style={styles.tocItem}>
            <Text style={styles.tocNumber}>
              {chapter?.chapterNumber > 0 ? `${chapter?.chapterNumber || index + 1}.` : ''}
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

export default SunsetSerifTemplate;
