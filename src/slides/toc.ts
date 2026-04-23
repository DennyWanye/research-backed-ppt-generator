import PptxGenJS from "pptxgenjs";
import { Theme } from "../config/theme";
import { SlideSpec } from "../types";
import { addPanel, addSlideBackground } from "./shared";

export function renderToc(pptx: PptxGenJS, slide: PptxGenJS.Slide, spec: SlideSpec, theme: Theme, visualData: string): void {
  addSlideBackground(slide, visualData, theme, spec.layoutVariant);
  slide.addText(spec.title, {
    x: 0.98,
    y: 0.92,
    w: 10.9,
    h: 0.6,
    fontFace: theme.fonts.heading,
    fontSize: theme.text.h1,
    bold: true,
    color: theme.colors.ink,
    margin: 0,
    align: "center",
  });
  slide.addText(spec.subtitle ?? "", {
    x: 1.12,
    y: 1.56,
    w: 10.6,
    h: 0.56,
    fontFace: theme.fonts.body,
    fontSize: theme.text.body,
    color: theme.colors.muted,
    margin: 0,
    align: "center",
  });
  (spec.sections ?? []).forEach((section, index) => {
    const baseX = 1.06 + index * 3.82;
    addPanel(pptx, slide, { x: baseX - 0.04, y: 4.1, w: 3.32, h: 1.65 }, theme, 28);
    slide.addText(`${index + 1}`, {
      x: baseX,
      y: 4.3,
      w: 0.62,
      h: 0.2,
      fontFace: theme.fonts.mono,
      fontSize: theme.text.small,
      color: theme.colors.accent,
      bold: true,
      margin: 0,
      align: "center",
    });
    slide.addText(section, {
      x: baseX + 0.12,
      y: 4.72,
      w: 3.18,
      h: 0.78,
      fontFace: theme.fonts.body,
      fontSize: theme.text.small,
      color: theme.colors.ink,
      bold: true,
      margin: 0,
      fit: "shrink",
      align: "left",
    });
  });
}
