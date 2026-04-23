import PptxGenJS from "pptxgenjs";
import { Theme } from "../config/theme";
import { SlideSpec } from "../types";
import { addPanel, addSlideBackground } from "./shared";

export function renderCover(pptx: PptxGenJS, slide: PptxGenJS.Slide, spec: SlideSpec, theme: Theme, visualData: string): void {
  addSlideBackground(slide, visualData, theme, spec.layoutVariant);
  const centered = spec.layoutVariant === "center-stage";
  if (centered) {
    addPanel(pptx, slide, { x: 3.18, y: 1.62, w: 6.98, h: 1.86 }, theme, 32);
    addPanel(pptx, slide, { x: 3.08, y: 3.62, w: 7.18, h: 0.8 }, theme, 34);
  }
  const kickerX = centered ? 4.45 : theme.spacing.outerX;
  const titleX = centered ? 3.28 : theme.spacing.outerX;
  const titleW = centered ? 6.8 : 5.6;
  const subtitleX = centered ? 3.24 : theme.spacing.outerX;
  const subtitleW = centered ? 6.9 : 5.2;
  slide.addText(spec.kicker ?? "Research-Backed Deck", {
    x: kickerX,
    y: 0.7,
    w: centered ? 4.6 : 3.2,
    h: 0.22,
    fontFace: theme.fonts.mono,
    fontSize: theme.text.small,
    color: theme.colors.accent,
    margin: 0,
    align: centered ? "center" : "left",
  });
  slide.addText(spec.title, {
    x: titleX,
    y: centered ? 1.86 : 1.26,
    w: titleW,
    h: centered ? 1.1 : 1.64,
    fontFace: theme.fonts.heading,
    fontSize: centered ? 21 : 25,
    bold: true,
    color: theme.colors.ink,
    breakLine: false,
    margin: 0,
    fit: "shrink",
    valign: "middle",
    align: centered ? "center" : "left",
  });
  slide.addText(spec.subtitle ?? "", {
    x: subtitleX,
    y: centered ? 3.8 : 3.05,
    w: subtitleW,
    h: centered ? 0.45 : 1.1,
    fontFace: theme.fonts.body,
    fontSize: centered ? theme.text.small : theme.text.h2,
    color: centered ? theme.colors.ink : theme.colors.muted,
    margin: 0,
    fit: "shrink",
    align: centered ? "center" : "left",
  });
  if (centered) {
    (spec.sections ?? []).slice(0, 3).forEach((section, index) => {
      const cardX = 1.82 + index * 3.24;
      addPanel(pptx, slide, { x: cardX, y: 5.06, w: 2.64, h: 0.86 }, theme, 30);
      slide.addText(`0${index + 1}`, {
        x: cardX + 0.16,
        y: 5.18,
        w: 0.34,
        h: 0.16,
        fontFace: theme.fonts.mono,
        fontSize: theme.text.tiny,
        color: theme.colors.accent,
        bold: true,
        margin: 0,
      });
      slide.addText(section, {
        x: cardX + 0.16,
        y: 5.42,
        w: 2.38,
        h: 0.24,
        fontFace: theme.fonts.body,
        fontSize: theme.text.tiny,
        color: theme.colors.ink,
        bold: true,
        margin: 0,
        fit: "shrink",
      });
    });
  } else {
    slide.addText((spec.sections ?? []).slice(0, 3).map((section, index) => `${index + 1}. ${section}`).join("\n"), {
      x: theme.spacing.outerX,
      y: 4.58,
      w: 4.6,
      h: 1.08,
      fontFace: theme.fonts.body,
      fontSize: theme.text.body,
      color: theme.colors.ink,
      breakLine: false,
      margin: 0,
      fit: "shrink",
    });
  }
}
