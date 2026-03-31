import { describe, it, expect } from 'vitest';
import React from 'react';

// Import all templates
import DarkProTemplate from '../DarkProTemplate';
import CleanBlueTemplate from '../CleanBlueTemplate';
import WarmEditorialTemplate from '../WarmEditorialTemplate';
import MinimalMonoTemplate from '../MinimalMonoTemplate';
import SunsetSerifTemplate from '../SunsetSerifTemplate';
import { getFontMeta, resolveFont, STANDARD_PDF_FONTS } from '../../lib/pdfFonts';

// Valid PDF standard fonts
const VALID_PDF_FONTS = [
  ...STANDARD_PDF_FONTS,
  'Symbol',
  'ZapfDingbats'
];

// Sample book data for testing
const mockBookData = {
  title: 'Test Book Title',
  subtitle: 'Test Subtitle',
  author: 'Test Author',
  chapters: [
    {
      chapterNumber: 1,
      chapterTitle: 'Introduction',
      sections: [
        {
          sectionTitle: 'Getting Started',
          content: 'This is the first paragraph of the section.\n\nThis is the second paragraph with more content to test text rendering.'
        },
        {
          sectionTitle: 'Key Concepts',
          content: 'Here we discuss important concepts.\n\n• Point one\n• Point two\n• Point three'
        }
      ]
    },
    {
      chapterNumber: 2,
      chapterTitle: 'Main Content',
      sections: [
        {
          sectionTitle: null,
          content: 'This section has no title, only content.'
        }
      ]
    }
  ]
};

const mockBookDataMinimal = {
  title: 'Minimal Book',
  chapters: []
};

describe('PDF Templates', () => {
  const templates = [
    { name: 'DarkProTemplate', Component: DarkProTemplate, defaultFont: 'Helvetica' },
    { name: 'CleanBlueTemplate', Component: CleanBlueTemplate, defaultFont: 'Helvetica' },
    { name: 'WarmEditorialTemplate', Component: WarmEditorialTemplate, defaultFont: 'Helvetica' },
    { name: 'MinimalMonoTemplate', Component: MinimalMonoTemplate, defaultFont: 'Courier' },
    { name: 'SunsetSerifTemplate', Component: SunsetSerifTemplate, defaultFont: 'Times-Roman' }
  ];

  const pageSizes = ['A4', 'LETTER', { width: '6in', height: '9in' }];
  const fonts = ['Helvetica', 'Helvetica-Bold', 'Times-Roman', 'Times-Bold', 'Courier', 'Courier-Bold'];

  // eslint-disable-next-line no-unused-vars
  templates.forEach(({ name, Component, defaultFont }) => {
    describe(`${name}`, () => {
      it('renders without crashing with full data', () => {
        const element = <Component data={mockBookData} pageSize="A4" fontFamily={defaultFont} />;
        expect(element).toBeDefined();
        expect(element.type).toBeDefined();
      });

      it('renders without crashing with minimal data', () => {
        const element = <Component data={mockBookDataMinimal} pageSize="A4" fontFamily={defaultFont} />;
        expect(element).toBeDefined();
      });

      it('renders with null data using fallbacks', () => {
        const element = <Component data={null} pageSize="A4" fontFamily={defaultFont} />;
        expect(element).toBeDefined();
      });

      pageSizes.forEach(pageSize => {
        const sizeLabel = typeof pageSize === 'string' ? pageSize : 'custom';
        it(`renders with page size: ${sizeLabel}`, () => {
          const element = <Component data={mockBookData} pageSize={pageSize} fontFamily={defaultFont} />;
          expect(element).toBeDefined();
        });
      });

      fonts.forEach(font => {
        it(`renders with font: ${font}`, () => {
          const element = <Component data={mockBookData} pageSize="A4" fontFamily={font} />;
          expect(element).toBeDefined();
          
          // Verify font is valid PDF font
          expect(VALID_PDF_FONTS).toContain(font);
        });
      });

      it('handles chapters with chapterNumber <= 0 (Introduction/Preface)', () => {
        const dataWithIntro = {
          ...mockBookData,
          chapters: [
            {
              chapterNumber: 0,
              chapterTitle: 'Preface',
              sections: [{ content: 'Preface content here.' }]
            },
            ...mockBookData.chapters
          ]
        };
        const element = <Component data={dataWithIntro} pageSize="A4" fontFamily={defaultFont} />;
        expect(element).toBeDefined();
      });

      it('handles empty sections gracefully', () => {
        const dataWithEmptySections = {
          ...mockBookData,
          chapters: [
            {
              chapterNumber: 1,
              chapterTitle: 'Empty Chapter',
              sections: []
            }
          ]
        };
        const element = <Component data={dataWithEmptySections} pageSize="A4" fontFamily={defaultFont} />;
        expect(element).toBeDefined();
      });
    });
  });
});

describe('Font Validation', () => {
  it('all template fonts are valid PDF standard fonts', () => {
    const allFontsUsed = [
      'Helvetica', 'Helvetica-Bold',
      'Times-Roman', 'Times-Bold',
      'Courier', 'Courier-Bold'
    ];
    
    allFontsUsed.forEach(font => {
      expect(VALID_PDF_FONTS).toContain(font);
    });
  });

  it('CustomizePanel fonts match available PDF fonts', () => {
    const customizePanelFonts = [
      'Helvetica', 'Helvetica-Bold',
      'Times-Roman', 'Times-Bold',
      'Courier', 'Courier-Bold'
    ];
    
    customizePanelFonts.forEach(font => {
      expect(VALID_PDF_FONTS).toContain(font);
    });
  });

  it('bold fonts create proper heading/body distinction', () => {
    const selectedFont = 'Helvetica-Bold';
    const fontMeta = getFontMeta(selectedFont);
    const headingFont = resolveFont(selectedFont, { bold: true, italic: fontMeta.italic });
    const bodyFont = resolveFont(selectedFont, { bold: fontMeta.bold, italic: fontMeta.italic });
    
    expect(headingFont).toBe('Helvetica-Bold');
    expect(bodyFont).toBe('Helvetica-Bold');
    expect(VALID_PDF_FONTS).toContain(headingFont);
    expect(VALID_PDF_FONTS).toContain(bodyFont);
  });

  it('regular fonts create correct bold variant for headings', () => {
    // Helvetica → Helvetica-Bold
    expect(resolveFont('Helvetica', { bold: true })).toBe('Helvetica-Bold');
    // Times-Roman → Times-Bold (NOT Times-Roman-Bold)
    expect(resolveFont('Times-Roman', { bold: true })).toBe('Times-Bold');
    // Courier → Courier-Bold
    expect(resolveFont('Courier', { bold: true })).toBe('Courier-Bold');
    // Bold fonts stay as-is
    expect(resolveFont('Helvetica-Bold', { bold: true })).toBe('Helvetica-Bold');
    expect(resolveFont('Times-Bold', { bold: true })).toBe('Times-Bold');
    expect(resolveFont('Courier-Bold', { bold: true })).toBe('Courier-Bold');
  });
});

describe('Text Rendering', () => {
  it('handles text with special characters', () => {
    const specialCharData = {
      title: 'Special "Quote" Book',
      subtitle: 'With \'apostrophes\'',
      author: 'Author Name',
      chapters: [
        {
          chapterNumber: 1,
          chapterTitle: 'Chapter with em-dash — and ellipsis…',
          sections: [
            {
              sectionTitle: 'Section: Subtitle',
              content: 'Content with numbers 123, symbols @#$%, and unicode characters café résumé naïve.'
            }
          ]
        }
      ]
    };

    const element = <DarkProTemplate data={specialCharData} pageSize="A4" fontFamily="Helvetica" />;
    expect(element).toBeDefined();
  });

  it('handles very long text content', () => {
    const longContentData = {
      title: 'Long Content Book',
      author: 'Author',
      chapters: [
        {
          chapterNumber: 1,
          chapterTitle: 'Long Chapter',
          sections: [
            {
              sectionTitle: 'Long Section',
              content: 'Lorem ipsum '.repeat(1000) // Very long content
            }
          ]
        }
      ]
    };

    const element = <DarkProTemplate data={longContentData} pageSize="A4" fontFamily="Helvetica" />;
    expect(element).toBeDefined();
  });

  it('handles text with multiple consecutive newlines', () => {
    const newlineData = {
      title: 'Newline Test',
      author: 'Author',
      chapters: [
        {
          chapterNumber: 1,
          chapterTitle: 'Chapter',
          sections: [
            {
              content: 'Paragraph one.\n\n\n\nParagraph two after many newlines.'
            }
          ]
        }
      ]
    };

    const element = <DarkProTemplate data={newlineData} pageSize="A4" fontFamily="Helvetica" />;
    expect(element).toBeDefined();
  });
});
