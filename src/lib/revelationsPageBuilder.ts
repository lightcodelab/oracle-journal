import { z } from 'zod';

export const colourSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/);
export const safePageUrl = (value: string) => /^(\/(?!\/)|#[a-zA-Z0-9_-]|https:\/\/|mailto:)/.test(value);
const urlSchema = z.string().max(2000).refine(v => v === '' || safePageUrl(v), 'Use a page address, https link, or email link');
export const pageBlockSchema = z.object({
  id: z.string(), type: z.enum(['text', 'image', 'button', 'faq', 'placeholder']), html: z.string().max(50000).default(''),
  title: z.string().max(10000).default(''),
  appearance: z.enum(['plain', 'card', 'callout', 'seal']).default('plain'),
  icon: z.enum(['none', 'eye', 'folder', 'flame', 'lantern', 'waves']).default('none'),
  src: z.string().max(2000).default(''), alt: z.string().max(500).default(''), href: urlSchema.default(''),
  size: z.enum(['body', 'eyebrow', 'heading', 'display', 'brand', 'quote', 'poetic', 'script', 'stat', 'note']).default('body'),
  colour: colourSchema.optional(), background: colourSchema.optional(),
  fit: z.enum(['cover', 'contain']).default('cover'),
});
export const pageRowSchema = z.object({
  id: z.string(), name: z.string().max(100), columns: z.number().int().min(1).max(6),
  cells: z.array(z.array(pageBlockSchema)).min(1).max(24),
  before: z.array(pageBlockSchema).default([]), after: z.array(pageBlockSchema).default([]),
  between: z.array(pageBlockSchema).default([]), splitAfter: z.number().int().min(0).max(24).default(0),
  hidden: z.boolean().default(false),
  tone: z.enum(['light', 'dark', 'soft']).default('light'),
  layout: z.enum(['standard', 'hero', 'banner', 'compact', 'exhibits', 'steps', 'results', 'proof', 'bios', 'price', 'faq', 'letter']).default('standard'),
  align: z.enum(['left', 'center', 'right']).default('left'),
  backgroundImage: z.string().max(2000).default(''),
  background: colourSchema.optional(), colour: colourSchema.optional(),
  overlay: z.number().min(0).max(0.9).default(0.35),
  padding: z.number().int().min(16).max(200).default(96),
});
export const landingPageSchema = z.object({
  version: z.literal(1),
  designVersion: z.number().int().optional(),
  palette: z.object({ light: colourSchema, dark: colourSchema, soft: colourSchema, ink: colourSchema, paper: colourSchema, accent: colourSchema, accentText: colourSchema, border: colourSchema, placeholder: colourSchema.default('#d5d2ce'), placeholderText: colourSchema.default('#564c45') }),
  rows: z.array(pageRowSchema).max(100),
});
export type PageBlock = z.infer<typeof pageBlockSchema>;
export type PageRow = z.infer<typeof pageRowSchema>;
export type LandingPage = z.infer<typeof landingPageSchema>;
export const newBlock = (type: PageBlock['type']): PageBlock => pageBlockSchema.parse({ id: crypto.randomUUID(), type, html: type === 'button' ? '<p>Draw My Card, $37 AUD</p>' : '<p>Your words here.</p>', href: '', title: type==='faq'?'<p>Your question here.</p>':'' });
export const resizeRow = (row: PageRow, columns: number): PageRow => {
  if (!Number.isInteger(columns) || columns < 1 || columns > 6) throw new Error('Choose between 1 and 6 columns');
  const cells = row.cells.map(cell => [...cell]);
  while (cells.length < columns) cells.push([]);
  if (row.splitAfter > 0 || row.layout === 'exhibits') return { ...row, columns, cells };
  if (cells.length > columns) cells[columns - 1].push(...cells.slice(columns).flat());
  return { ...row, columns, cells: cells.slice(0, columns) };
};
export const removeRow = (page: LandingPage, id: string, confirmed: boolean): LandingPage => confirmed ? { ...page, rows: page.rows.filter(row => row.id !== id) } : page;