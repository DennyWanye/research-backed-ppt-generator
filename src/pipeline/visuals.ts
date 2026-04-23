import { createVisualBrief } from "../providers/image";
import { DeckPlan } from "../types";

export function enrichVisuals(deckPlan: DeckPlan): DeckPlan {
  return {
    ...deckPlan,
    slides: deckPlan.slides.map((slide) => ({
      ...slide,
      visualBrief: createVisualBrief(slide),
    })),
  };
}
