// Fails the build if the site drifts from its design system (Voiceprint, docs/VOICEPRINT.md):
// flat colour with one signal line, so no gradients, shadows or blur; every colour and
// type size from the tokens; no template buzzwords.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative } from 'node:path';
import { breakpoints } from '../src/design/tokens.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const SCAN = ['src'];
const EXTS = new Set(['.astro', '.css', '.ts', '.md', '.mdx', '.yaml', '.yml', '.json']);

const cssRules = [
  [/linear-gradient\(/i, 'gradient'],
  [/radial-gradient\(/i, 'gradient'],
  [/conic-gradient\(/i, 'gradient'],
  [/box-shadow\s*:(?!\s*none)/i, 'drop shadow'],
  [/text-shadow\s*:(?!\s*none)/i, 'text shadow'],
  [/backdrop-filter\s*:/i, 'glass blur'],
  [/filter\s*:\s*blur\(/i, 'blur'],
];

const wordRules = [
  /\bpassionate\b/i,
  /\bcutting[- ]edge\b/i,
  /\bleverag(e|es|ed|ing)\b/i,
  /\bseamless(ly)?\b/i,
  /\bsynerg(y|ies)\b/i,
  /\brockstar\b/i,
  /\bninja\b/i,
  /\bgame[- ]changer\b/i,
];

const emoji = /\p{Extended_Pictographic}/u;
// No italic is shipped (DESIGN_PLAN call 6): no <em> or *emphasis* in content.
const italic = [/<em\b/i, /(?<![*\w])\*(?![\s*])[^*\n]+?(?<![\s*])\*(?![*\w])/];
const isContent = (file) => /src\/content\/.+\.(mdx?|ya?ml)$/.test(file);
// Scales and breakpoints (DESIGN_PLAN Step 18): type sizes come from the tokens, and
// every width query uses a named breakpoint (the value, or one above it for min-width).
// Share cards (1200 px images) and print (points) size themselves.
const isStyled = (file) => /\.(astro|css)$/.test(file) && !/og\/\[slug\]|print\.css$/.test(file);
// Colours come from src/design/tokens.ts. The CV's print block and the share cards
// carry their own (paper and ink for the PDF; fixed 1200 px images).
const isTokenColoured = (file) => /\.(astro|css)$/.test(file) && !/og\/\[slug\]|print\.css$|pages\/cv\.astro$/.test(file);
const literalColour = /#[0-9a-fA-F]{3,8}\b(?![\w-])|\brgba?\(|\bhsla?\(/;
const literalSize = /\bfont(-size)?\s*:[^;{}]*?(?<![\w-])\d+(\.\d+)?px/;
const widths = new Set(Object.values(breakpoints).flatMap((v) => [v, v - 1, v + 1]));
const widthQuery = /\(\s*(?:(?:min|max)-width\s*:\s*|width\s*[<>]=?\s*)(\d+)px/g;
const headingLine = /^\s*(#{1,6}\s|<h[1-6][\s>])/i;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (EXTS.has(extname(name))) yield path;
  }
}

const problems = [];
for (const base of SCAN) {
  for (const file of walk(join(ROOT, base))) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      const where = `${relative(ROOT, file)}:${i + 1}`;
      for (const [re, what] of cssRules) if (re.test(line)) problems.push(`${where}  ${what}`);
      for (const re of wordRules) if (re.test(line)) problems.push(`${where}  banned word "${line.match(re)[0]}"`);
      if (headingLine.test(line) && emoji.test(line)) problems.push(`${where}  emoji in a heading`);
      if (isTokenColoured(file) && literalColour.test(line.replace(/&#\w+;|href="#[^"]*"|url\(#[^)]*\)|id="[^"]*"/g, '')))
        problems.push(`${where}  literal colour (use a token from src/design/tokens.ts)`);
      if (isStyled(file) && literalSize.test(line)) problems.push(`${where}  literal font size (use a --type-* token)`);
      if (isStyled(file) && line.includes('@media'))
        for (const m of line.matchAll(widthQuery))
          if (!widths.has(+m[1])) problems.push(`${where}  breakpoint ${m[1]}px is not a named one (tokens.ts)`);
      if (isContent(file) && !line.trimStart().startsWith('#') && italic.some((re) => re.test(line)))
        problems.push(`${where}  italic in content (none is shipped)`);
    });
  }
}

if (problems.length) {
  console.error(`lint:design found ${problems.length} problem(s):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('lint:design ok');
