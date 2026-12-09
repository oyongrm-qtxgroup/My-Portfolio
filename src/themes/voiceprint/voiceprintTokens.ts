// Generated from src/design/tokens.ts by `npm run astryx:theme`: do not edit.
// Change tokens.ts, then run that command again.
export const palettes = {
  "paper": {
    "bg": "#F4F6F8",
    "surface": "#FFFFFF",
    "ink": "#0B1017",
    "ink2": "#4B5866",
    "line": "#D6DDE4",
    "accent": "#C43A1C",
    "signal": "#C43A1C",
    "signalInk": "#FFFFFF",
    "cool": "#00728C",
    "mid": "#6A3FE0",
    "shadow": "#0B1017"
  },
  "night": {
    "bg": "#06080C",
    "surface": "#0D1117",
    "ink": "#F3F6F8",
    "ink2": "#9BA8B4",
    "line": "#1C2430",
    "accent": "#FF8563",
    "signal": "#FF6B4A",
    "signalInk": "#1A0500",
    "cool": "#4FE3FF",
    "mid": "#9A6BFF",
    "shadow": "#000000"
  }
} as const;

export const radii = {
  "panel": "16px",
  "pill": "999px"
} as const;

export const rules = {
  "hair": "1px",
  "fine": "1.5px",
  "firm": "2px",
  "heavy": "3px"
} as const;

export const motion = {
  "fast": "0.2s",
  "base": "0.45s",
  "slow": "0.7s",
  "ease": "cubic-bezier(0.2, 0.7, 0, 1)"
} as const;
