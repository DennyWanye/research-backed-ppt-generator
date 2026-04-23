import { DeckPlan, SlideSpec } from "../types";
import { localize } from "../utils/language";

function buildNotes(slide: SlideSpec, language: DeckPlan["request"]["targetLanguage"]): string {
  switch (slide.type) {
    case "cover":
      return localize(
        language,
        `这一页先用一句判断拉住观众：${slide.subtitle}\n再说明这不是泛泛趋势总结，而是一套有立场的深度拆解。\n最后顺势过渡到目录，告诉观众接下来会分三步把问题讲透。`,
        `Use the opening slide to anchor one sharp conclusion: ${slide.subtitle}\nExplain that this is not a generic trend recap but a stance-led deep dive.\nThen transition into the structure and tell the audience how the argument will unfold.`,
      );
    case "toc":
      return localize(
        language,
        "这一页不要逐字念目录，而是快速建立预期：先讲为什么现在必须重视，再讲真正变化发生在哪里，最后讲观众该怎么调整判断。",
        "Do not read the table of contents line by line. Use it to set expectation: why the topic matters now, what is really changing, and what the audience should do with that insight.",
      );
    case "section-divider":
      return localize(
        language,
        `这一页只做节奏切换，重点是抛出本章问题：${slide.subtitle}\n停顿半秒，再切进下一页的核心证据。`,
        `Use this divider to reset the pace and tee up the question for the section: ${slide.subtitle}\nPause briefly, then move directly into the proof slide.`,
      );
    case "content":
      return localize(
        language,
        `这一页先讲主结论：${slide.title}\n然后按三个要点展开，不要平铺资料，而是把证据当作帮结论加固的材料。\n最后用证据卡收口，并过渡到下一部分为什么更重要。`,
        `Start with the claim: ${slide.title}\nThen walk the audience through the three points, using evidence to reinforce the conclusion instead of dumping research.\nClose on the evidence card and transition into why the next section matters more.`,
      );
    case "summary":
      return localize(
        language,
        "这一页不要说“总结一下”，而是像下判词一样，把三条判断收紧。\n讲完后直接给观众一个可执行的下一步，确保这套信息真正落地。",
        "Do not say \"to summarize.\" Deliver the close like a verdict and compress the deck into three judgments.\nEnd with one concrete next move so the insight feels usable, not merely informative.",
      );
  }
}

export function attachSpeakerNotes(deckPlan: DeckPlan): DeckPlan {
  return {
    ...deckPlan,
    slides: deckPlan.slides.map((slide) => ({
      ...slide,
      speakerNotes: buildNotes(slide, deckPlan.request.targetLanguage),
    })),
  };
}
