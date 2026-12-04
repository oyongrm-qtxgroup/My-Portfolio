// Single source of truth for colour tokens. Base.astro renders these as CSS
// custom properties; the /system page computes contrast from the same values.
//
// Voiceprint, second pass (owner's brief, 4 Dec 2026: "darker and more electric", with
// glow, glass and depth). A near-black ground; coral stays the signal, the colour of a
// human voice; `cool` is the machine's answer, an electric cyan; `mid` is the violet a
// gradient passes through between them. `accent` is coral as text. `shadow` is what a
// raised panel casts. The two themes keep their stored names, `paper` (light) and
// `night` (dark), so a visitor's saved choice still applies.

export const palettes = {
  paper: {
    bg: '#F4F6F8',
    surface: '#FFFFFF',
    ink: '#0B1017',
    ink2: '#4B5866',
    line: '#D6DDE4',
    accent: '#C43A1C',
    signal: '#C43A1C',
    signalInk: '#FFFFFF',
    cool: '#00728C',
    mid: '#6A3FE0',
    shadow: '#0B1017',
  },
  night: {
    bg: '#06080C',
    surface: '#0D1117',
    ink: '#F3F6F8',
    ink2: '#9BA8B4',
    line: '#1C2430',
    accent: '#FF8563',
    signal: '#FF6B4A',
    signalInk: '#1A0500',
    cool: '#4FE3FF',
    mid: '#9A6BFF',
    shadow: '#000000',
  },
} as const;

/** What a printed page uses, whichever theme is on screen: black ink on white paper,
 *  as the CV has always printed. The new look is for screens. */
export const printPalette = {
  bg: '#F6F6F3',
  surface: '#FFFFFF',
  ink: '#141413',
  ink2: '#56564F',
  line: '#D8D8D2',
  accent: '#1D3FD8',
  signal: '#C8322A',
  signalInk: '#FFFFFF',
  cool: '#1D3FD8',
  mid: '#56564F',
  shadow: '#141413',
} as const;

export type Mode = keyof typeof palettes;
export type Token = keyof (typeof palettes)['paper'];

export const cssName: Record<Token, string> = {
  bg: '--bg',
  surface: '--surface',
  ink: '--ink',
  ink2: '--ink-2',
  line: '--line',
  accent: '--accent',
  signal: '--signal',
  signalInk: '--signal-ink',
  cool: '--cool',
  mid: '--mid',
  shadow: '--shadow',
};

function declarations(p: Record<Token, string>, scheme: 'light' | 'dark'): string {
  const vars = (Object.keys(p) as Token[]).map((t) => `${cssName[t]}:${p[t]}`).join(';');
  return `${vars};color-scheme:${scheme}`;
}

// No-JS visitors get the OS preference; with JS the bootstrap script sets data-theme.
// Print always uses the print palette, whichever theme is on screen.
const light = declarations(palettes.paper, 'light');
const dark = declarations(palettes.night, 'dark');
const colourCss = [
  `:root,:root[data-theme="paper"]{${light}}`,
  `:root[data-theme="night"]{${dark}}`,
  `@media (prefers-color-scheme:dark){:root:not([data-theme]){${dark}}}`,
  `@media print{:root,:root[data-theme],:root:not([data-theme]){${declarations(printPalette, 'light')}}}`,
].join('\n');

// ── Scales (DESIGN_PLAN Step 7: new components use these from day one; the old
// literals are snapped to them in Step 18). Rendered as custom properties below.

/** Spacing steps in px: --space-1 … --space-10. */
export const space = [4, 8, 12, 16, 20, 24, 32, 40, 56, 72] as const;

/** Rule (line) widths: hairline dividers, figure strokes, ruled rows, emphasis. */
export const rules = { hair: '1px', fine: '1.5px', firm: '2px', heavy: '3px' } as const;

/** Type sizes (Step 7, completed in Step 18 with the sizes the site actually sets):
 *  mono labels; body text from small print to the lead; titles; and fluid headings
 *  and display sizes, which scale with the window between their two ends. */
export const type = {
  'mono-xs': '11px',
  'mono-s': '12px',
  mono: '13px',
  small: '15px',
  ui: '16px',
  'body-s': '17px',
  body: '18px',
  'body-m': '19px',
  'body-l': '20px',
  lead: '22px',
  'title-s': '24px',
  'title-m': '28px',
  title: '34px',
  'title-l': '40px',
  'lead-fluid': 'clamp(20px, 2.4vw, 28px)',
  subhead: 'clamp(26px, 3vw, 34px)',
  heading: 'clamp(30px, 3.4vw, 44px)',
  'display-s': 'clamp(36px, 5vw, 56px)',
  'display-m': 'clamp(40px, 6.4vw, 80px)',
  display: 'clamp(44px, 7.4vw, 92px)',
  'display-l': 'clamp(56px, 10vw, 132px)',
} as const;

/** Breakpoints (Step 18), as plain numbers: CSS media queries can't read custom
 *  properties, so `npm run lint:design` holds every width query in src/ to these
 *  (a max-width at the value, a min-width one above it). */
export const breakpoints = { narrow: 480, phone: 640, menu: 760, stack: 900, wide: 1100 } as const;

/** Corner radii: panels set into the ground, and fully rounded buttons and chips. */
export const radii = { panel: '16px', pill: '999px' } as const;

/** Motion: durations and the one easing curve. */
export const motion = { fast: '0.2s', base: '0.45s', slow: '0.7s', ease: 'cubic-bezier(0.2, 0.7, 0, 1)' } as const;

export const scalesCss = `:root{${[
  ...space.map((v, i) => `--space-${i + 1}:${v}px`),
  ...Object.entries(rules).map(([k, v]) => `--rule-${k}:${v}`),
  ...Object.entries(type).map(([k, v]) => `--type-${k}:${v}`),
  ...Object.entries(radii).map(([k, v]) => `--radius-${k}:${v}`),
  ...Object.entries(motion).map(([k, v]) => `--motion-${k}:${v}`),
].join(';')}}`;

/** Everything Base.astro renders into the page head: colours, then the scales. */
export const tokensCss = `${colourCss}\n${scalesCss}`;

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function wcagLevel(ratio: number): 'AAA' | 'AA' | 'fail' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  return 'fail';
}
