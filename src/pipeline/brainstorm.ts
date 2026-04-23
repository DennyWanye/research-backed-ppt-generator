import { KNOWLEDGE_TALK_STYLE } from "../config/defaults";
import { BrainstormResult, NormalizedDeckRequest } from "../types";
import { localize } from "../utils/language";

export function brainstormDeck(request: NormalizedDeckRequest): BrainstormResult {
  const sections = [
    {
      id: "section-1",
      title: localize(
        request.targetLanguage,
        `为什么“${request.topic}”值得现在讲`,
        "Why this matters now",
      ),
      goal: localize(
        request.targetLanguage,
        "建立问题的重要性与现实紧迫感。",
        "Establish the urgency and strategic importance of the topic.",
      ),
      promptQuestion: localize(
        request.targetLanguage,
        "为什么这个问题不能再用旧理解处理？",
        "Why can this topic no longer be read with old assumptions?",
      ),
    },
    {
      id: "section-2",
      title: localize(
        request.targetLanguage,
        "真正发生的变化是什么",
        "What is actually changing underneath the headline",
      ),
      goal: localize(
        request.targetLanguage,
        "拆清机制、误解与关键证据。",
        "Separate the mechanism from the noise and identify the decisive evidence.",
      ),
      promptQuestion: localize(
        request.targetLanguage,
        "哪些变化是表象，哪些变化会重排格局？",
        "Which changes are superficial and which ones reshape the landscape?",
      ),
    },
    {
      id: "section-3",
      title: localize(
        request.targetLanguage,
        "对观众最重要的行动判断",
        "What the audience should do with this insight",
      ),
      goal: localize(
        request.targetLanguage,
        "把抽象判断收束成可执行结论。",
        "Convert the insight into action-ready judgment.",
      ),
      promptQuestion: localize(
        request.targetLanguage,
        "看完之后，观众应该如何调整自己的判断和行动？",
        "After this deck, what should the audience change in their decisions or actions?",
      ),
    },
  ];

  return {
    topicBrief: localize(
      request.targetLanguage,
      `${request.topic} 需要被讲成一个“有立场、有证据、有行动含义”的深度拆解问题，而不是泛泛而谈的趋势摘要。`,
      `${request.topic} should be framed as a deep-dive argument with a point of view, evidence, and action implications instead of a generic trend recap.`,
    ),
    thesis: request.stance,
    hook: localize(
      request.targetLanguage,
      "先给判断，再拆清误解、机制与行动边界。",
      "Lead with the conclusion, then clarify the misconception, mechanism, and action boundary.",
    ),
    argumentStructure: [
      localize(request.targetLanguage, "先立结论", "State the conclusion early"),
      localize(request.targetLanguage, "再拆误解", "Correct the common misconception"),
      localize(request.targetLanguage, "再给证据", "Back it with public evidence"),
      localize(request.targetLanguage, "最后落行动", "Finish with action or judgment"),
    ],
    sections: sections.slice(0, KNOWLEDGE_TALK_STYLE.preferredSectionCount),
  };
}
