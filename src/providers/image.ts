import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { Theme } from "../config/theme";
import { SlideSpec, VisualBrief } from "../types";
import { createVisualDataUri } from "../utils/svg";

export function createVisualBrief(slide: SlideSpec): VisualBrief {
  const subject = slide.type === "content"
    ? slide.title
    : slide.subtitle ?? slide.title;
  const compositionByType: Record<SlideSpec["type"], string> = {
    cover: "Full-slide atmospheric background plate with one strong focal subject and generous negative space",
    toc: "Full-slide restrained editorial background plate with low-detail atmosphere and clear visual calm",
    "section-divider": "Full-slide cinematic divider background with one strong focal moment and soft depth",
    content: "Full-slide premium editorial background plate with a clear focal subject, subdued midground, and uncluttered low-frequency texture",
    summary: "Full-slide elegant closing background plate with subdued atmosphere, restrained focal subject, and calm finish",
  };
  const subjectByType: Record<SlideSpec["type"], string> = {
    cover: subject,
    toc: "abstract visual metaphor related to the topic",
    "section-divider": subject,
    content: subject,
    summary: "restrained symbolic closing image related to the topic",
  };
  const backgroundOnlyPrompt = [
    slide.title,
    subjectByType[slide.type],
    compositionByType[slide.type],
    "background image only",
    "no text",
    "no labels",
    "no charts with readable words",
    "cinematic lighting",
    "editorial presentation aesthetic",
    "premium keynote mood",
    "16:9",
  ].join("; ");

  return {
    purpose: slide.type === "content"
      ? "Provide a clean atmospheric background plate while the PPT renderer handles all typography and layout."
      : "Provide a clean background plate while the PPT renderer handles all typography and layout.",
    subject,
    style: "Premium keynote presentation background, editorial, cinematic, background-only plate, no text in image",
    composition: compositionByType[slide.type],
    imagePrompt: backgroundOnlyPrompt,
  };
}

export function createVisualAsset(slide: SlideSpec, theme: Theme): string {
  if (slide.imageOverride) {
    const absolute = resolve(slide.imageOverride);
    if (existsSync(absolute)) {
      return absolute;
    }
  }

  return createVisualDataUri(slide, theme);
}
