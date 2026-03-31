const STANDARD_FONT_FAMILIES = {
  'Helvetica': {
    regular: 'Helvetica',
    bold: 'Helvetica-Bold',
    italic: 'Helvetica-Oblique',
    boldItalic: 'Helvetica-BoldOblique',
  },
  'Times-Roman': {
    regular: 'Times-Roman',
    bold: 'Times-Bold',
    italic: 'Times-Italic',
    boldItalic: 'Times-BoldItalic',
  },
  'Courier': {
    regular: 'Courier',
    bold: 'Courier-Bold',
    italic: 'Courier-Oblique',
    boldItalic: 'Courier-BoldOblique',
  },
};

const FONT_ALIAS_TO_BASE = {
  'Helvetica-Bold': 'Helvetica',
  'Helvetica-Oblique': 'Helvetica',
  'Helvetica-BoldOblique': 'Helvetica',
  'Times-Bold': 'Times-Roman',
  'Times-Italic': 'Times-Roman',
  'Times-BoldItalic': 'Times-Roman',
  'Courier-Bold': 'Courier',
  'Courier-Oblique': 'Courier',
  'Courier-BoldOblique': 'Courier',
};

const DEFAULT_BASE_FONT = 'Helvetica';

export const normalizeFontFamily = (fontFamily = DEFAULT_BASE_FONT) => {
  if (STANDARD_FONT_FAMILIES[fontFamily]) return fontFamily;
  if (FONT_ALIAS_TO_BASE[fontFamily]) return FONT_ALIAS_TO_BASE[fontFamily];
  return DEFAULT_BASE_FONT;
};

export const getFontMeta = (fontFamily = DEFAULT_BASE_FONT) => {
  const base = normalizeFontFamily(fontFamily);
  const bold = /Bold/i.test(fontFamily);
  const italic = /(Italic|Oblique)/i.test(fontFamily);
  return { base, bold, italic };
};

export const resolveFont = (fontFamily, { bold = false, italic = false } = {}) => {
  const base = normalizeFontFamily(fontFamily);
  const family = STANDARD_FONT_FAMILIES[base] || STANDARD_FONT_FAMILIES[DEFAULT_BASE_FONT];

  if (bold && italic) return family.boldItalic;
  if (bold) return family.bold;
  if (italic) return family.italic;
  return family.regular;
};

export const STANDARD_PDF_FONTS = Object.values(STANDARD_FONT_FAMILIES)
  .flatMap(({ regular, bold, italic, boldItalic }) => [regular, bold, italic, boldItalic]);

