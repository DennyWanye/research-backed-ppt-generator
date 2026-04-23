import PptxGenJS from "pptxgenjs";
import { Theme } from "../config/theme";
import { SlideSpec } from "../types";
import { addPanel, addSlideBackground } from "./shared";

export function renderSectionDivider(pptx: PptxGenJS, slide: PptxGenJS.Slide, spec: SlideSpec, theme: Theme, visualData: string): void {
  addSlideBackground(slide, visualData, theme, spec.layoutVariant);
  const centered = spec.layoutVariant === "center-stage";
  const right = spec.layoutVariant === "right-focus";
  const top = spec.layoutVariant === "top-band";
  const x = centered ? 2.2 : right ? 6.7 : 1.0;
  const w = centered ? 8.8 : right ? 5.2 : 8.3;
  if (!top) {
    addPanel(
      pptx,
      slide,
      centered
        ? { x: 2.55, y: 1.44, w: 8.1, h: 2.1 }
        : right
          ? { x: 6.45, y: 1.18, w: 5.55, h: 2.35 }
          : { x: 0.9, y: 1.16, w: 7.25, h: 2.3 },
      theme,
      30,
    );
  }
  slide.addText(spec.kicker ?? "", {
    x,
    y: top ? 0.96 : 1.08,
    w: centered ? 3.6 : 2.8,
    h: 0.24,
    fontFace: theme.fonts.mono,
    fontSize: theme.text.small,
    color: theme.colors.accent,
    margin: 0,
    align: centered ? "center" : "left",
  });
  slide.addText(spec.title, {
    x,
    y: top ? 1.24 : 1.52,
    w,
    h: centered ? 1.5 : top ? 1.02 : 1.2,
    fontFace: theme.fonts.heading,
    fontSize: top ? 20.5 : 23,
    bold: true,
    color: theme.colors.ink,
    margin: 0,
    fit: "shrink",
    align: centered ? "center" : "left",
  });
  slide.addText(spec.subtitle ?? "", {
    x,
    y: centered ? 3.18 : top ? 2.26 : 2.92,
    w: centered ? 8.0 : right ? 4.9 : 5.8,
    h: top ? 0.54 : 0.92,
    fontFace: theme.fonts.body,
    fontSize: top ? theme.text.small : theme.text.h2,
    color: theme.colors.muted,
    margin: 0,
    fit: "shrink",
    align: centered ? "center" : "left",
  });
}
