import PptxGenJS from "pptxgenjs";
import { Theme } from "../config/theme";
import { LayoutVariant } from "../types";

export interface VisualBounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface TextBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

function imageSource(source: string): { data: string } | { path: string } {
  return source.startsWith("data:image/")
    ? { data: source }
    : { path: source };
}

export function applyCanvas(pptx: PptxGenJS, slide: PptxGenJS.Slide, theme: Theme): void {
  slide.background = { color: theme.colors.background };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: theme.canvas.width,
    h: theme.canvas.height,
    line: { color: theme.colors.background, transparency: 100 },
    fill: { color: theme.colors.background },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: theme.spacing.outerX,
    y: 0.48,
    w: 1.02,
    h: 0.06,
    line: { color: theme.colors.accent, transparency: 100 },
    fill: { color: theme.colors.accent },
  });
  slide.addShape(pptx.ShapeType.arc, {
    x: 8.6,
    y: -0.8,
    w: 4.8,
    h: 3.6,
    line: { color: theme.colors.cobalt, transparency: 75, width: 1 },
    fill: { color: theme.colors.cobalt, transparency: 78 },
    rotate: 18,
  });
  slide.addShape(pptx.ShapeType.arc, {
    x: -0.2,
    y: 4.2,
    w: 4.4,
    h: 2.8,
    line: { color: theme.colors.accent, transparency: 82, width: 1 },
    fill: { color: theme.colors.accent, transparency: 86 },
    rotate: -8,
  });
}

function addOverlay(slide: PptxGenJS.Slide, box: TextBox, theme: Theme, transparency = 18): void {
  slide.addShape("roundRect", {
    x: box.x,
    y: box.y,
    w: box.w,
    h: box.h,
    rectRadius: 0.12,
    line: { color: theme.colors.background, transparency: 100 },
    fill: { color: theme.colors.background, transparency },
  });
}

export function accentBarBox(layout: LayoutVariant, theme: Theme): TextBox {
  switch (layout) {
    case "center-stage":
      return { x: 4.9, y: 0.48, w: 1.0, h: 0.06 };
    case "right-focus":
      return { x: 9.5, y: 0.48, w: 1.0, h: 0.06 };
    default:
      return { x: theme.spacing.outerX, y: 0.48, w: 1.02, h: 0.06 };
  }
}

export function addSlideBackground(slide: PptxGenJS.Slide, source: string, theme: Theme, layout: LayoutVariant): void {
  slide.addImage({
    ...imageSource(source),
    x: 0,
    y: 0,
    w: theme.canvas.width,
    h: theme.canvas.height,
  });

  slide.addShape("rect", {
    x: 0,
    y: 0,
    w: theme.canvas.width,
    h: theme.canvas.height,
    line: { color: theme.colors.background, transparency: 100 },
    fill: { color: theme.colors.background, transparency: 42 },
  });

  switch (layout) {
    case "left-focus":
      addOverlay(slide, { x: 0, y: 0, w: 6.7, h: theme.canvas.height }, theme, 18);
      break;
    case "right-focus":
      addOverlay(slide, { x: 6.55, y: 0, w: 6.78, h: theme.canvas.height }, theme, 18);
      break;
    case "center-stage":
      addOverlay(slide, { x: 2.5, y: 1.35, w: 8.35, h: 2.55 }, theme, 26);
      break;
    case "top-band":
      addOverlay(slide, { x: 0.86, y: 0.7, w: 11.58, h: 1.92 }, theme, 24);
      break;
    case "bottom-band":
      addOverlay(slide, { x: 0.86, y: 4.9, w: 11.58, h: 1.65 }, theme, 24);
      break;
    case "three-column":
      addOverlay(slide, { x: 0.86, y: 0.72, w: 11.58, h: 1.55 }, theme, 24);
      break;
  }

  const accent = accentBarBox(layout, theme);
  slide.addShape("rect", {
    x: accent.x,
    y: accent.y,
    w: accent.w,
    h: accent.h,
    line: { color: theme.colors.accent, transparency: 100 },
    fill: { color: theme.colors.accent },
  });
}

export function addCapsule(pptx: PptxGenJS, slide: PptxGenJS.Slide, text: string, x: number, y: number, theme: Theme): void {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w: Math.max(1.2, text.length * 0.11),
    h: 0.34,
    rectRadius: 0.06,
    line: { color: theme.colors.line, width: 1 },
    fill: { color: theme.colors.panelSoft, transparency: 16 },
  });
  slide.addText(text, {
    x: x + 0.12,
    y: y + 0.055,
    w: Math.max(0.9, text.length * 0.11 - 0.2),
    h: 0.18,
    fontFace: theme.fonts.body,
    fontSize: theme.text.tiny,
    color: theme.colors.ink,
    margin: 0,
  });
}

export function addPanel(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  box: TextBox,
  theme: Theme,
  transparency = 18,
): void {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: box.x,
    y: box.y,
    w: box.w,
    h: box.h,
    rectRadius: 0.12,
    line: { color: theme.colors.line, width: 1, transparency: 28 },
    fill: { color: theme.colors.background, transparency },
  });
}

export function addVisualPanel(slide: PptxGenJS.Slide, source: string, bounds: VisualBounds, theme: Theme): void {
  slide.addImage({
    ...imageSource(source),
    x: bounds.x,
    y: bounds.y,
    w: bounds.w,
    h: bounds.h,
    rounding: true,
  });
  slide.addShape("roundRect", {
    x: bounds.x,
    y: bounds.y,
    w: bounds.w,
    h: bounds.h,
    rectRadius: 0.12,
    line: { color: theme.colors.line, width: 1.2, transparency: 12 },
    fill: { color: theme.colors.panelSoft, transparency: 100 },
  });
}

export function addFooter(slide: PptxGenJS.Slide, label: string, theme: Theme): void {
  slide.addText(label, {
    x: theme.spacing.outerX,
    y: 7.02,
    w: 5.2,
    h: 0.18,
    fontFace: theme.fonts.body,
    fontSize: theme.text.tiny,
    color: theme.colors.muted,
    margin: 0,
  });
}
