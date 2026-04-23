import PptxGenJS from "pptxgenjs";
import { Theme } from "../config/theme";
import { SlideSpec } from "../types";
import { inferLanguage, localize } from "../utils/language";
import { addPanel, addSlideBackground } from "./shared";

export function renderContent(pptx: PptxGenJS, slide: PptxGenJS.Slide, spec: SlideSpec, theme: Theme, visualData: string): void {
  addSlideBackground(slide, visualData, theme, spec.layoutVariant);
  const evidenceLabel = localize(
    inferLanguage(spec.evidence ?? spec.title),
    "证据卡",
    "Evidence card",
  );
  const left = spec.layoutVariant === "left-focus";
  const panelX = left ? 0.82 : 6.55;
  const panelW = 5.96;
  const kickerX = panelX + 0.22;
  const kickerY = 0.92;
  const titleX = panelX + 0.22;
  const titleY = 1.34;
  const titleW = 5.35;
  const subtitleX = titleX;
  const subtitleY = 2.38;
  const subtitleW = 5.4;
  const bulletStartY = 3.08;
  const bulletX = panelX + 0.22;
  const bulletTextW = 5.12;
  const evidenceX = panelX + 0.22;
  const evidenceY = 5.26;
  const evidenceW = 5.18;
  addPanel(
    pptx,
    slide,
    { x: panelX, y: 0.94, w: panelW, h: 5.5 },
    theme,
    34,
  );
  slide.addText(spec.kicker ?? spec.sectionTitle ?? "Content", {
    x: kickerX,
    y: kickerY,
    w: 4.8,
    h: 0.22,
    fontFace: theme.fonts.mono,
    fontSize: theme.text.small,
    color: theme.colors.accent,
    margin: 0,
  });
  slide.addText(spec.title, {
    x: titleX,
    y: titleY,
    w: titleW,
    h: 0.96,
    fontFace: theme.fonts.heading,
    fontSize: 16.8,
    bold: true,
    color: theme.colors.ink,
    margin: 0,
    fit: "shrink",
  });
  slide.addText(spec.subtitle ?? "", {
    x: subtitleX,
    y: subtitleY,
    w: subtitleW,
    h: 0.42,
    fontFace: theme.fonts.body,
    fontSize: theme.text.small,
    color: theme.colors.muted,
    margin: 0,
  });
  spec.bodyPoints.forEach((point, index) => {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: bulletX,
      y: bulletStartY + index * 0.68,
      w: 0.13,
      h: 0.13,
      line: { color: theme.colors.accent, transparency: 100 },
      fill: { color: index === 0 ? theme.colors.accent : theme.colors.cobalt },
    });
    slide.addText(point, {
      x: bulletX + 0.24,
      y: bulletStartY - 0.08 + index * 0.68,
      w: bulletTextW,
      h: 0.42,
      fontFace: theme.fonts.body,
      fontSize: theme.text.body,
      color: theme.colors.ink,
      margin: 0,
      fit: "shrink",
    });
  });
  slide.addText(evidenceLabel, {
    x: evidenceX,
    y: evidenceY,
    w: 1.2,
    h: 0.18,
    fontFace: theme.fonts.mono,
    fontSize: theme.text.tiny,
    color: theme.colors.accent,
    margin: 0,
  });
  slide.addText(spec.evidence ?? "", {
    x: evidenceX,
    y: evidenceY + 0.28,
    w: evidenceW,
    h: 0.86,
    fontFace: theme.fonts.body,
    fontSize: theme.text.small,
    color: theme.colors.ink,
    margin: 0,
    fit: "shrink",
  });
}
