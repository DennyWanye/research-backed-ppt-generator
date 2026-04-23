export const theme = {
  canvas: {
    width: 13.333,
    height: 7.5,
  },
  colors: {
    ink: "F5F1E8",
    paper: "FBF8F2",
    background: "111318",
    panel: "181C24",
    panelSoft: "212733",
    line: "313846",
    accent: "C7A66A",
    accentSoft: "E5D1A7",
    cobalt: "5B8CFF",
    rose: "E67B7B",
    muted: "9BA3B5",
    shadow: "0C0F14",
  },
  fonts: {
    heading: "Aptos Display",
    body: "Aptos",
    mono: "Cascadia Mono",
  },
  spacing: {
    outerX: 0.72,
    outerY: 0.58,
    gutter: 0.34,
  },
  text: {
    title: 24,
    h1: 22,
    h2: 16,
    body: 10.5,
    small: 8.5,
    tiny: 7.5,
  },
};

export type Theme = typeof theme;
