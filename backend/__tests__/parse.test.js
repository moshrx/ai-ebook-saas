const { normalizeBookData, mockParseText } = require('../server');

describe('normalizeBookData', () => {
  it('returns normalized ebook data', () => {
    const text = 'My Title\n\nChapter 1: Start\nHello world.';
    const result = normalizeBookData({}, text);

    expect(result).toHaveProperty('title');
    expect(result).toHaveProperty('author');
    expect(Array.isArray(result.chapters)).toBe(true);
    expect(result.chapters.length).toBeGreaterThan(0);

    const chapter = result.chapters[0];
    expect(chapter).toHaveProperty('chapterNumber');
    expect(chapter).toHaveProperty('chapterTitle');
    expect(Array.isArray(chapter.sections)).toBe(true);
    expect(chapter.sections.length).toBeGreaterThan(0);
    expect(chapter.sections[0]).toHaveProperty('content');
  });
});

describe('mockParseText', () => {
  it('extracts title, subtitle, author, and chapters', () => {
    const text = [
      'The Complete Guide to Mindful Living',
      'A Practical Approach to Finding Peace in a Busy World',
      'By Dr. Sarah Mitchell',
      '',
      'Chapter 1: Understanding Mindfulness',
      'The Modern Challenge',
      "In today's fast-paced world, finding moments of peace can seem impossible.",
      '',
      'Chapter 2: Getting Started',
      'Creating Your Practice Space',
      'Your environment plays a crucial role in developing a consistent mindfulness practice.'
    ].join('\n');

    const result = mockParseText(text);

    expect(result.title).toBe('The Complete Guide to Mindful Living');
    expect(result.subtitle).toBe('A Practical Approach to Finding Peace in a Busy World');
    expect(result.author).toBe('Dr. Sarah Mitchell');
    expect(result.chapters.length).toBe(2);
    expect(result.chapters[0].chapterTitle).toBe('Understanding Mindfulness');
    expect(result.chapters[1].chapterTitle).toBe('Getting Started');
    expect(result.chapters[0].sections.length).toBeGreaterThan(0);
  });
});
