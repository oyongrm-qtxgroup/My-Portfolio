// Keeps the Astryx Voiceprint theme (src/themes/voiceprint) on the site's tokens.
// Astryx builds a local theme only from files inside its own folder, so this copies
// the values the theme uses out of src/design/tokens.ts into voiceprintTokens.ts there,
// then rebuilds the theme's CSS and module. Run it after changing either file:
//   npm run astryx:theme
// With --check it changes nothing and fails if the copy no longer matches tokens.ts.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { motion, palettes, radii, rules } from '../src/design/tokens.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIR = 'src/themes/voiceprint';
const OUT = `${ROOT}${DIR}/voiceprintTokens.ts`;

const values = { palettes, radii, rules, motion };
const text = `// Generated from src/design/tokens.ts by \`npm run astryx:theme\`: do not edit.
// Change tokens.ts, then run that command again.
${Object.entries(values)
  .map(([name, value]) => `export const ${name} = ${JSON.stringify(value, null, 2)} as const;`)
  .join('\n\n')}
`;

let current = '';
try {
  current = readFileSync(OUT, 'utf8');
} catch {}

if (process.argv.includes('--check')) {
  if (current !== text) {
    console.error(`astryx:theme: ${DIR}/voiceprintTokens.ts is out of date with src/design/tokens.ts. Run npm run astryx:theme.`);
    process.exit(1);
  }
  console.log('astryx:theme ok');
} else {
  writeFileSync(OUT, text);
  execFileSync('npx', ['astryx', 'theme', 'build', `${DIR}/voiceprintTheme.ts`], { cwd: ROOT, stdio: 'inherit' });
}
