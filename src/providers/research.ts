import { BrainstormResult, LanguageCode, NormalizedDeckRequest, ResearchCard, SourceRecord } from "../types";
import { localize } from "../utils/language";

function pickSources(sourceSeeds: SourceRecord[], index: number): SourceRecord[] {
  if (sourceSeeds.length === 0) {
    return [];
  }

  return [sourceSeeds[index % sourceSeeds.length]];
}

function fallbackSources(request: NormalizedDeckRequest, sectionTitle: string, index: number): SourceRecord[] {
  const baseTitle = localize(
    request.targetLanguage,
    `${request.topic}：公开资料检索建议 ${index + 1}`,
    `${request.topic}: public research query ${index + 1}`,
  );

  return [
    {
      title: baseTitle,
      url: `https://www.google.com/search?q=${encodeURIComponent(`${request.topic} ${sectionTitle}`)}`,
      publisher: localize(request.targetLanguage, "公开检索", "Public search"),
      summary: localize(
        request.targetLanguage,
        "第一版默认 provider 未接入实时检索时，用公开检索入口占位，便于后续替换为真实 research provider。",
        "Fallback query entry used when a live research provider is unavailable.",
      ),
    },
  ];
}

export function buildResearchCards(request: NormalizedDeckRequest, brainstorm: BrainstormResult): ResearchCard[] {
  return brainstorm.sections.map((section, index) => {
    const seededSources = pickSources(request.sourceSeeds, index);
    const sources = seededSources.length > 0 ? seededSources : fallbackSources(request, section.title, index);
    const sourceLabel = sources[0]?.publisher ?? sources[0]?.title ?? localize(request.targetLanguage, "公开资料", "public research");

    return {
      cardId: `c${String(index + 1).padStart(2, "0")}`,
      sectionId: section.id,
      sectionTitle: section.title,
      pageGoal: section.goal,
      coreClaim: localize(
        request.targetLanguage,
        `${section.title}不是背景信息，而是支撑“${request.stance}”的关键论据。`,
        `${section.title} is not context filler; it is a proof point for the stance that ${request.stance}.`,
      ),
      bodyPoints: [
        localize(
          request.targetLanguage,
          `先用一句明确判断回应“${section.promptQuestion}”。`,
          `Open with a direct answer to "${section.promptQuestion}".`,
        ),
        localize(
          request.targetLanguage,
          `再用 ${sourceLabel} 这类同语种公开资料，把结论从观点推到证据。`,
          `Use same-language public material such as ${sourceLabel} to move from opinion to evidence.`,
        ),
        localize(
          request.targetLanguage,
          "最后把这一页收束成对观众可执行的判断或观察框架。",
          "Close the slide with a takeaway the audience can immediately use.",
        ),
      ],
      evidence: localize(
        request.targetLanguage,
        `证据卡：优先引用 ${sourceLabel} 的数据、定义或判断，再补一个能说明变化方向的案例。`,
        `Evidence card: start with data or framing from ${sourceLabel}, then add one case that shows where the trend is headed.`,
      ),
      supportingFacts: sources.map((source) =>
        localize(
          request.targetLanguage,
          `${source.publisher ?? source.title} 可用于支撑本页主张：${source.summary ?? "补充一条与本页命题一致的数据或定义。"}。`,
          `${source.publisher ?? source.title} can support this slide: ${source.summary ?? "Add one aligned metric, definition, or public finding."}.`,
        ),
      ),
      caseStudy: localize(
        request.targetLanguage,
        `案例建议：选择一个最能体现“${section.title}”变化方向的组织、产品或岗位样本。`,
        `Case direction: pick a concrete company, product, or role that makes "${section.title}" feel tangible.`,
      ),
      visualIntent: localize(
        request.targetLanguage,
        `用高质感封面风视觉，把“${section.title}”转译成一个能看懂趋势与张力的画面。`,
        `Translate "${section.title}" into a premium keynote-style image that conveys movement and tension.`,
      ),
      speakerAngle: localize(
        request.targetLanguage,
        "这一页要先立判断，再拆误解，最后给证据，不要平铺资料。",
        "Lead with the claim, correct the misconception, then land the evidence.",
      ),
      sources,
    };
  });
}
