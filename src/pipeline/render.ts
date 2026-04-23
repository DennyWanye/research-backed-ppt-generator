import PptxGenJS from "pptxgenjs";
import { dirname } from "node:path";
import { theme } from "../config/theme";
import { createVisualAsset } from "../providers/image";
import { DeckPlan } from "../types";
import { ensureDir } from "../utils/fs";
import { renderContent } from "../slides/content";
import { renderCover } from "../slides/cover";
import { renderSectionDivider } from "../slides/section-divider";
import { renderSummary } from "../slides/summary";
import { renderToc } from "../slides/toc";

export async function renderDeck(deckPlan: DeckPlan, outputPath: string): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "OpenAI Codex";
  pptx.company = "OpenAI";
  pptx.subject = deckPlan.request.topic;
  pptx.title = deckPlan.request.topic;

  for (const slideSpec of deckPlan.slides) {
    const slide = pptx.addSlide();
    const visualData = createVisualAsset(slideSpec, theme);

    switch (slideSpec.type) {
      case "cover":
        renderCover(pptx, slide, slideSpec, theme, visualData);
        break;
      case "toc":
        renderToc(pptx, slide, slideSpec, theme, visualData);
        break;
      case "section-divider":
        renderSectionDivider(pptx, slide, slideSpec, theme, visualData);
        break;
      case "content":
        renderContent(pptx, slide, slideSpec, theme, visualData);
        break;
      case "summary":
        renderSummary(pptx, slide, slideSpec, theme, visualData);
        break;
    }

    slide.addNotes(slideSpec.speakerNotes);
  }

  await ensureDir(dirname(outputPath));
  await pptx.writeFile({ fileName: outputPath, compression: true });
}
