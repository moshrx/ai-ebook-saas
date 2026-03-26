export const normalizeBookData = (data, originalText = '') => {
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
