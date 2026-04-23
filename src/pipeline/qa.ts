import { DeckPlan, QAResult } from "../types";
import { titleStrength } from "../utils/text";

export function runQA(deckPlan: DeckPlan): QAResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const slides = deckPlan.slides;

  const counts = {
    cover: slides.filter((slide) => slide.type === "cover").length,
    toc: slides.filter((slide) => slide.type === "toc").length,
    sectionDivider: slides.filter((slide) => slide.type === "section-divider").length,
    content: slides.filter((slide) => slide.type === "content").length,
    summary: slides.filter((slide) => slide.type === "summary").length,
  };

  if (slides.length < 8 || slides.length > 10) {
    errors.push(`Deck must contain 8-10 slides; received ${slides.length}.`);
  }
  if (counts.cover !== 1) {
    errors.push("Deck must contain exactly one cover slide.");
  }
  if (counts.toc !== 1) {
    errors.push("Deck must contain exactly one TOC slide.");
  }
  if (counts.summary !== 1) {
    errors.push("Deck must contain exactly one summary slide.");
  }
  if (counts.sectionDivider < 1 || counts.content < 1) {
    errors.push("Deck must contain at least one section divider and one content slide.");
  }

  slides.forEach((slide) => {
    if (!slide.speakerNotes.trim()) {
      errors.push(`Slide ${slide.slideId} is missing speaker notes.`);
    }
    if (!slide.title.trim()) {
      errors.push(`Slide ${slide.slideId} is missing a title.`);
    } else if (!titleStrength(slide.title)) {
      warnings.push(`Slide ${slide.slideId} title may be too weak or too short.`);
    }
    if (slide.type === "content" && (slide.bodyPoints.length < 2 || slide.bodyPoints.length > 4)) {
      errors.push(`Content slide ${slide.slideId} must contain 2-4 body points.`);
    }
  });

  const noteCoverage = slides.filter((slide) => slide.speakerNotes.trim().length > 0).length / slides.length;

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    metrics: {
      slideCount: slides.length,
      contentSlides: counts.content,
      noteCoverage,
    },
  };
}
