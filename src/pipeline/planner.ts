import { DeckPlan, BrainstormResult, LayoutVariant, NormalizedDeckRequest, ResearchCard, SlideSpec } from "../types";
import { localize } from "../utils/language";

function dividerLayout(index: number): LayoutVariant {
  return index % 3 === 0 ? "center-stage" : index % 3 === 1 ? "right-focus" : "top-band";
}

function contentLayout(index: number): LayoutVariant {
  return index % 2 === 0 ? "left-focus" : "right-focus";
}

export function planDeck(request: NormalizedDeckRequest, brainstorm: BrainstormResult, cards: ResearchCard[]): DeckPlan {
  const slides: SlideSpec[] = [];
  const sectionTitles = brainstorm.sections.map((section) => section.title);

  const summaryPoints = cards.length >= 3
    ? cards.slice(0, 3).map((card) => card.coreClaim)
    : [
      request.stance,
      localize(
        request.targetLanguage,
        "真正拉开差距的，不是知道这件事，而是能否基于它重写自己的判断框架。",
        "The gap does not come from knowing about the shift; it comes from updating your decision framework around it.",
      ),
      localize(
        request.targetLanguage,
        "下一步最值得做的，是把今天的结论翻译成具体动作、资源投入和优先级排序。",
        "The next move is to convert today's conclusion into concrete actions, resource allocation, and prioritization.",
      ),
    ];

  slides.push({
    slideId: "s01",
    type: "cover",
    title: request.topic,
    kicker: localize(request.targetLanguage, "知识口播演示", "Knowledge Talk Deck"),
    subtitle: brainstorm.thesis,
    bodyPoints: [],
    sections: sectionTitles,
    layoutVariant: "center-stage",
    visualBrief: {
      purpose: "Set tone and establish the topic with authority.",
      subject: request.topic,
      style: "Premium keynote cover visual, editorial, cinematic, clean composition",
      composition: "Centered title zone with atmospheric space around it and strong depth behind",
      imagePrompt: request.topic,
    },
    speakerNotes: "",
    sources: [],
    imageOverride: request.imageOverrides.s01,
  });

  slides.push({
    slideId: "s02",
    type: "toc",
    title: localize(request.targetLanguage, "这份演示真正要回答的三个问题：", "The three questions this deck is really answering:"),
    subtitle: brainstorm.hook,
    bodyPoints: [],
    sections: sectionTitles,
    layoutVariant: "top-band",
    visualBrief: {
      purpose: "Preview the argument and set viewer expectations.",
      subject: "Table of contents",
      style: "Editorial navigation slide, restrained premium visual",
      composition: "Top title band with three structured chapter zones across the lower canvas",
      imagePrompt: `TOC for ${request.topic}`,
    },
    speakerNotes: "",
    sources: [],
    imageOverride: request.imageOverrides.s02,
  });

  let slideCounter = 3;
  cards.forEach((card, index) => {
    slides.push({
      slideId: `s${String(slideCounter).padStart(2, "0")}`,
      type: "section-divider",
      title: card.sectionTitle,
      kicker: localize(request.targetLanguage, `章节 ${index + 1}`, `Section ${index + 1}`),
      subtitle: card.pageGoal,
      bodyPoints: [],
      sectionTitle: card.sectionTitle,
      layoutVariant: dividerLayout(index),
      visualBrief: {
        purpose: "Reset rhythm before the next proof point.",
        subject: card.sectionTitle,
        style: "Cinematic divider, rich atmosphere, minimal text",
        composition: "Statement-led divider with varied text-safe zone and full-slide atmosphere",
        imagePrompt: card.sectionTitle,
      },
      speakerNotes: "",
      sources: [],
      imageOverride: request.imageOverrides[`s${String(slideCounter).padStart(2, "0")}`],
    });
    slideCounter += 1;

    slides.push({
      slideId: `s${String(slideCounter).padStart(2, "0")}`,
      type: "content",
      title: card.coreClaim,
      kicker: card.sectionTitle,
      subtitle: card.pageGoal,
      bodyPoints: card.bodyPoints,
      evidence: card.evidence,
      sectionTitle: card.sectionTitle,
      layoutVariant: contentLayout(index),
      visualBrief: {
        purpose: card.visualIntent,
        subject: card.sectionTitle,
        style: "Premium keynote cover visual, editorial, cinematic, clean composition",
        composition: "Alternating editorial layout with dedicated text-safe architecture and a strong visual field",
        imagePrompt: card.visualIntent,
      },
      speakerNotes: "",
      sources: card.sources,
      imageOverride: request.imageOverrides[`s${String(slideCounter).padStart(2, "0")}`],
    });
    slideCounter += 1;
  });

  slides.push({
    slideId: `s${String(slideCounter).padStart(2, "0")}`,
    type: "summary",
    title: localize(
      request.targetLanguage,
      `关于“${request.topic}”，最后收束成三个判断`,
      "Three hard conclusions for the AI shift in knowledge work",
    ),
    subtitle: localize(request.targetLanguage, "不是把资料讲完，而是把判断讲清。", "Do not end by recapping facts. End by clarifying judgment."),
    bodyPoints: [],
    layoutVariant: "three-column",
    summaryPoints,
    visualBrief: {
      purpose: "Deliver a memorable finish with strong compression.",
      subject: "Three final takeaways",
      style: "Premium close slide, assertive and calm",
      composition: "Upper title band with three strong takeaway zones distributed across the slide",
      imagePrompt: "summary slide with three conclusions",
    },
    speakerNotes: "",
    sources: cards.flatMap((card) => card.sources).slice(0, 3),
    imageOverride: request.imageOverrides[`s${String(slideCounter).padStart(2, "0")}`],
  });

  return {
    request,
    brainstorm,
    slides,
  };
}
