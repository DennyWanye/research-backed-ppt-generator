import PptxGenJS from "pptxgenjs";
import { Theme } from "../config/theme";
import { SlideSpec } from "../types";
import { addPanel, addSlideBackground } from "./shared";

export function renderSummary(pptx: PptxGenJS, slide: PptxGenJS.Slide, spec: SlideSpec, theme: Theme, visualData: string): void {
  addSlideBackground(slide, visualData, theme, spec.layoutVariant);
  addPanel(pptx, slide, { x: 0.82, y: 0.74, w: 11.7, h: 1.75 }, theme, 30);
  slide.addText(spec.title, {
    x: 1.02,
    y: 0.94,
    w: 10.4,
    h: 0.72,
    fontFace: theme.fonts.heading,
    fontSize: 18.5,
    bold: true,
    color: theme.colors.ink,
    margin: 0,
    align: "center",
    fit: "shrink",
  });
  slide.addText(spec.subtitle ?? "", {
    x: 1.28,
    y: 1.74,
    w: 9.9,
    h: 0.24,
    fontFace: theme.fonts.body,
    fontSize: theme.text.tiny,
    color: theme.colors.muted,
    margin: 0,
    align: "center",
  });
  (spec.summaryPoints ?? []).slice(0, 3).forEach((point, index) => {
    const x = 0.96 + index * 4.02;
    addPanel(pptx, slide, { x, y: 3.02, w: 3.38, h: 2.24 }, theme, 28);
    slide.addText(`0${index + 1}`, {
      x: x + 0.22,
      y: 3.26,
      w: 0.4,
      h: 0.2,
      fontFace: theme.fonts.mono,
      fontSize: theme.text.small,
      color: theme.colors.accent,
      bold: true,
      margin: 0,
    });
    slide.addText(point, {
      x: x + 0.22,
      y: 4.16,
      w: 2.94,
      h: 0.86,
      fontFace: theme.fonts.body,
      fontSize: theme.text.small,
      color: theme.colors.ink,
      margin: 0,
      fit: "shrink",
    });
  });
}
