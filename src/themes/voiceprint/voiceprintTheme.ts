// Voiceprint for Astryx components: the site's look (docs/VOICEPRINT.md) as an Astryx
// theme, so Astryx parts sit in the same near-black ground, coral signal and Archivo type
// as the rest of the site. It extends Neutral and changes only what Voiceprint decides.
//
// Every colour, radius and duration comes from src/design/tokens.ts, by way of the copy
// in voiceprintTokens.ts (Astryx builds a theme only from files in its own folder).
// After changing this file or tokens.ts, copy and rebuild with: npm run astryx:theme
import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';
import { motion, palettes, radii, rules } from './voiceprintTokens.ts';

const { paper, night } = palettes;
const ms = (seconds: string) => Math.round(parseFloat(seconds) * 1000);

export const voiceprintTheme = defineTheme({
  name: 'voiceprint',
  extends: neutralTheme,

  // Cool greys, like the site's ink and lines. No accent seed here: a coral seed tints the
  // whole grey ramp brown. The accent and its ink are set below instead.
  color: { neutralStyle: 'cool' },

  // The font stacks of src/styles/base.css (--font-body, --font-display, --font-mono).
  // The faces themselves are loaded by src/styles/fonts.css.
  typography: {
    scale: { base: 16, ratio: 1.25 },
    body: { family: 'Archivo Variable', fallbacks: "'Archivo Text Fallback', system-ui, sans-serif" },
    heading: {
      family: 'Archivo Variable',
      fallbacks:
        "'Archivo Fallback Narrow', 'Archivo Fallback Avenir', 'Archivo Fallback Roboto', 'Archivo Fallback Arial', sans-serif-condensed, sans-serif",
      weight: 'bold',
    },
    code: { family: 'IBM Plex Mono', fallbacks: "'Plex Mono Fallback', 'Plex Mono Fallback Noto', ui-monospace, monospace" },
  },

  motion: { fast: ms(motion.fast), medium: ms(motion.base), slow: ms(motion.slow), ratio: 0.75, easing: motion.ease },

  tokens: {
    // The ground, the panels set into it, and the ink on them: [light (paper), dark (night)].
    '--color-background-body': [paper.bg, night.bg],
    '--color-background-surface': [paper.surface, night.surface],
    '--color-background-card': [paper.surface, night.surface],
    '--color-text-primary': [paper.ink, night.ink],
    '--color-text-secondary': [paper.ink2, night.ink2],
    '--color-border': [paper.line, night.line],

    // Coral is the signal: the fill of a primary action, and `accent` when it is text.
    '--color-accent': [paper.signal, night.signal],
    '--color-on-accent': [paper.signalInk, night.signalInk],
    '--color-text-accent': [paper.accent, night.accent],

    // The site's focus ring (base.css :focus-visible).
    '--focus-outline-color': [paper.accent, night.accent],
    '--focus-outline-width': rules.firm,
    '--focus-outline-offset': '3px',

    // Fully rounded buttons and controls; panels at the site's panel radius.
    '--radius-element': radii.pill,
    '--radius-container': radii.panel,
  },

  components: {
    // Headings in the condensed cut, as the site's .title role sets them.
    heading: { base: { fontStretch: '78%' } },
  },
});
