import { DEFAULT_PAGE_TARGET, DEFAULT_PROFILE } from "../config/defaults";
import { NormalizedDeckRequest, RawDeckRequest } from "../types";
import { inferLanguage, localize } from "../utils/language";
import { clamp, slugify } from "../utils/text";

export function normalizeRequest(raw: RawDeckRequest): NormalizedDeckRequest {
  if (!raw.topic || raw.topic.trim().length === 0) {
    throw new Error("`topic` is required.");
  }

  const targetLanguage = raw.targetLanguage ?? inferLanguage(raw.topic);
  const targetPages = clamp(raw.targetPages ?? DEFAULT_PAGE_TARGET, 8, 10);

  return {
    topic: raw.topic.trim(),
    audience: raw.audience?.trim() || localize(targetLanguage, "关注趋势判断与实用框架的知识型观众", "knowledge-first audience looking for practical insight"),
    stance: raw.stance?.trim() || localize(
      targetLanguage,
      `${raw.topic.trim()}不是一个中性趋势，它会重排价值分布与决策方式。`,
      `${raw.topic.trim()} is not a neutral trend; it reshapes where value and decision-making sit.`,
    ),
    targetLanguage,
    targetPages,
    profile: raw.profile ?? DEFAULT_PROFILE,
    slug: slugify(raw.topic.trim()),
    sourceSeeds: raw.sourceSeeds ?? [],
    researchCardsPath: raw.researchCardsPath,
    imageOverrides: raw.imageOverrides ?? {},
  };
}
