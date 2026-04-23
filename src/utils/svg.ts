import { Theme } from "../config/theme";
import { LayoutVariant, SlideSpec } from "../types";

interface OrbitConfig {
  glowCx: number;
  glowCy: number;
  glowRadius: number;
  frameX: number;
  frameY: number;
  frameW: number;
  frameH: number;
  accentX: number;
  accentY: number;
  mirror: boolean;
}

function orbitForLayout(layout: LayoutVariant): OrbitConfig {
  switch (layout) {
    case "right-focus":
      return {
        glowCx: 330,
        glowCy: 364,
        glowRadius: 286,
        frameX: 140,
        frameY: 118,
        frameW: 468,
        frameH: 490,
        accentX: 188,
        accentY: 168,
        mirror: true,
      };
    case "center-stage":
      return {
        glowCx: 640,
        glowCy: 330,
        glowRadius: 250,
        frameX: 910,
        frameY: 118,
        frameW: 248,
        frameH: 460,
        accentX: 954,
        accentY: 170,
        mirror: false,
      };
    case "top-band":
      return {
        glowCx: 960,
        glowCy: 420,
        glowRadius: 280,
        frameX: 820,
        frameY: 172,
        frameW: 280,
        frameH: 410,
        accentX: 860,
        accentY: 232,
        mirror: false,
      };
    case "bottom-band":
      return {
        glowCx: 960,
        glowCy: 258,
        glowRadius: 260,
        frameX: 844,
        frameY: 82,
        frameW: 254,
        frameH: 390,
        accentX: 878,
        accentY: 138,
        mirror: false,
      };
    case "three-column":
      return {
        glowCx: 1020,
        glowCy: 334,
        glowRadius: 228,
        frameX: 926,
        frameY: 124,
        frameW: 206,
        frameH: 380,
        accentX: 954,
        accentY: 184,
        mirror: false,
      };
    case "left-focus":
    default:
      return {
        glowCx: 952,
        glowCy: 364,
        glowRadius: 286,
        frameX: 780,
        frameY: 118,
        frameW: 468,
        frameH: 490,
        accentX: 826,
        accentY: 168,
        mirror: false,
      };
  }
}

function createFrameMarkup(config: OrbitConfig, theme: Theme): string {
  const shortBars = [
    { x: config.accentX, y: config.accentY + 148, w: 138, h: 18, opacity: 0.2 },
    { x: config.accentX, y: config.accentY + 180, w: 188, h: 18, opacity: 0.16 },
    { x: config.accentX, y: config.accentY + 212, w: 154, h: 18, opacity: 0.12 },
  ];

  return `
    <g opacity="0.96">
      <rect x="${config.frameX}" y="${config.frameY}" width="${config.frameW}" height="${config.frameH}" rx="30" fill="none" stroke="#${theme.colors.line}" stroke-width="2"/>
      <rect x="${config.accentX}" y="${config.accentY}" width="188" height="126" rx="24" fill="#${theme.colors.panelSoft}" opacity="0.74"/>
      <rect x="${config.accentX}" y="${config.accentY + 116}" width="134" height="20" rx="10" fill="#${theme.colors.accent}" opacity="0.9"/>
      ${shortBars.map((bar) => `<rect x="${bar.x}" y="${bar.y}" width="${bar.w}" height="${bar.h}" rx="9" fill="#${theme.colors.ink}" opacity="${bar.opacity}"/>`).join("")}
      <circle cx="${config.accentX + 184}" cy="${config.accentY + 292}" r="62" fill="#${theme.colors.cobalt}" opacity="0.24"/>
      <circle cx="${config.accentX + 100}" cy="${config.accentY + 288}" r="48" fill="#${theme.colors.accent}" opacity="0.34"/>
    </g>
  `;
}

function createGuideBands(layout: LayoutVariant, theme: Theme): string {
  if (layout === "top-band") {
    return `<rect x="84" y="84" width="1112" height="138" rx="28" fill="#${theme.colors.background}" opacity="0.16"/>`;
  }
  if (layout === "bottom-band") {
    return `<rect x="84" y="510" width="1112" height="116" rx="28" fill="#${theme.colors.background}" opacity="0.16"/>`;
  }
  if (layout === "three-column") {
    return [
      `<rect x="86" y="330" width="300" height="224" rx="24" fill="#${theme.colors.background}" opacity="0.12"/>`,
      `<rect x="490" y="330" width="300" height="224" rx="24" fill="#${theme.colors.background}" opacity="0.1"/>`,
      `<rect x="894" y="330" width="220" height="224" rx="24" fill="#${theme.colors.background}" opacity="0.08"/>`,
    ].join("");
  }
  if (layout === "center-stage") {
    return `<rect x="276" y="146" width="728" height="210" rx="36" fill="#${theme.colors.background}" opacity="0.12"/>`;
  }

  return "";
}

function createAccentArcs(config: OrbitConfig, theme: Theme): string {
  const upper = config.mirror
    ? "M1134 224C968 96 822 286 642 184C478 90 310 150 180 262"
    : "M146 224C312 96 458 286 638 184C802 90 970 150 1100 262";
  const lower = config.mirror
    ? "M1180 522C980 332 872 494 726 456C558 410 480 624 266 572C184 552 130 510 90 470"
    : "M100 522C300 332 408 494 554 456C722 410 800 624 1014 572C1096 552 1150 510 1190 470";

  return `
    <g opacity="0.38">
      <path d="${upper}" stroke="#${theme.colors.cobalt}" stroke-width="2" fill="none"/>
      <path d="${lower}" stroke="#${theme.colors.accentSoft}" stroke-width="3" fill="none"/>
    </g>
  `;
}

export function createVisualDataUri(slide: SlideSpec, theme: Theme): string {
  const orbit = orbitForLayout(slide.layoutVariant);
  const glow2Cx = slide.layoutVariant === "right-focus" ? 860 : 320;
  const glow2Cy = slide.layoutVariant === "bottom-band" ? 560 : 540;
  const glow2Radius = slide.type === "cover" ? 250 : 214;
  const cornerArcOpacity = slide.type === "summary" ? 0.5 : 0.72;
  const textureOpacity = slide.type === "section-divider" ? 0.08 : 0.05;
  const svg = `
  <svg width="1280" height="720" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#${theme.colors.background}"/>
        <stop offset="58%" stop-color="#${theme.colors.panel}"/>
        <stop offset="100%" stop-color="#${theme.colors.shadow}"/>
      </linearGradient>
      <radialGradient id="glow1" cx="${Math.round((orbit.glowCx / 1280) * 100)}%" cy="${Math.round((orbit.glowCy / 720) * 100)}%" r="44%">
        <stop offset="0%" stop-color="#${theme.colors.cobalt}" stop-opacity="0.62"/>
        <stop offset="100%" stop-color="#${theme.colors.cobalt}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="glow2" cx="${Math.round((glow2Cx / 1280) * 100)}%" cy="${Math.round((glow2Cy / 720) * 100)}%" r="38%">
        <stop offset="0%" stop-color="#${theme.colors.accent}" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#${theme.colors.accent}" stop-opacity="0"/>
      </radialGradient>
      <pattern id="grain" width="120" height="120" patternUnits="userSpaceOnUse">
        <path d="M0 22H120M0 86H120M24 0V120M88 0V120" stroke="#${theme.colors.paper}" stroke-opacity="${textureOpacity}" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="1280" height="720" fill="url(#bg)"/>
    <rect width="1280" height="720" fill="url(#grain)"/>
    <circle cx="${orbit.glowCx}" cy="${orbit.glowCy}" r="${orbit.glowRadius}" fill="url(#glow1)"/>
    <circle cx="${glow2Cx}" cy="${glow2Cy}" r="${glow2Radius}" fill="url(#glow2)"/>
    <path d="M1086 -34C1178 -18 1262 58 1288 146C1312 228 1268 316 1188 354L1064 312C1114 214 1110 86 1086 -34Z" fill="#${theme.colors.cobalt}" opacity="${cornerArcOpacity}"/>
    <path d="M142 590C230 584 326 604 390 650L228 690C192 662 160 628 142 590Z" fill="#${theme.colors.accent}" opacity="0.16"/>
    ${createAccentArcs(orbit, theme)}
    ${createGuideBands(slide.layoutVariant, theme)}
    ${createFrameMarkup(orbit, theme)}
    <rect x="76" y="74" width="102" height="6" rx="3" fill="#${theme.colors.accent}"/>
  </svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
