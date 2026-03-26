import { describe, it, expect } from 'vitest';
import { normalizeBookData } from './normalizeBookData';

describe('normalizeBookData', () => {
  it('fills defaults and ensures chapter structure', () => {
    const text = 'My Book\n\nSome content here.';
    const result = normalizeBookData({}, text);

    expect(result.title).toBe('My Book');
    expect(result.author).toBe('Unknown');
    expect(Array.isArray(result.chapters)).toBe(true);
    expect(result.chapters.length).toBeGreaterThan(0);
    expect(result.chapters[0].sections.length).toBeGreaterThan(0);
  });

  it('normalizes sections with string content', () => {
    const input = {
      title: 'Title',
      chapters: [
        { chapterNumber: 2, chapterTitle: 'Two', sections: [{ content: 42 }] }
      ]
    };
    const result = normalizeBookData(input);
    expect(result.chapters[0].chapterNumber).toBe(2);
    expect(result.chapters[0].sections[0].content).toBe('42');
  });
});
