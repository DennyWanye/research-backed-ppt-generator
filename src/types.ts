export type LanguageCode = "en-US" | "zh-CN";
export type PresentationProfile = "knowledge-talk";
export type SlideType = "cover" | "toc" | "section-divider" | "content" | "summary";
export type LayoutVariant = "left-focus" | "right-focus" | "center-stage" | "top-band" | "bottom-band" | "three-column";

export interface SourceRecord {
  title: string;
  url: string;
  publisher?: string;
  summary?: string;
}

export interface RawDeckRequest {
  topic: string;
  audience?: string;
  stance?: string;
  targetLanguage?: LanguageCode;
  targetPages?: number;
  profile?: PresentationProfile;
  sourceSeeds?: SourceRecord[];
  researchCardsPath?: string;
  imageOverrides?: Record<string, string>;
}

export interface NormalizedDeckRequest {
  topic: string;
  audience: string;
  stance: string;
  targetLanguage: LanguageCode;
  targetPages: number;
  profile: PresentationProfile;
  slug: string;
  sourceSeeds: SourceRecord[];
  researchCardsPath?: string;
  imageOverrides: Record<string, string>;
}

export interface BrainstormSection {
  id: string;
  title: string;
  goal: string;
  promptQuestion: string;
}

export interface BrainstormResult {
  topicBrief: string;
  thesis: string;
  hook: string;
  argumentStructure: string[];
  sections: BrainstormSection[];
}

export interface ResearchCard {
  cardId: string;
  sectionId: string;
  sectionTitle: string;
  pageGoal: string;
  coreClaim: string;
  bodyPoints: string[];
  evidence: string;
  supportingFacts: string[];
  caseStudy: string;
  visualIntent: string;
  speakerAngle: string;
  sources: SourceRecord[];
}

export interface VisualBrief {
  purpose: string;
  subject: string;
  style: string;
  composition: string;
  imagePrompt: string;
}

export interface SlideSpec {
  slideId: string;
  type: SlideType;
  title: string;
  kicker?: string;
  subtitle?: string;
  sectionTitle?: string;
  bodyPoints: string[];
  evidence?: string;
  summaryPoints?: string[];
  sections?: string[];
  layoutVariant: LayoutVariant;
  visualBrief: VisualBrief;
  speakerNotes: string;
  sources: SourceRecord[];
  imageOverride?: string;
}

export interface DeckPlan {
  request: NormalizedDeckRequest;
  brainstorm: BrainstormResult;
  slides: SlideSpec[];
}

export interface QAResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  metrics: {
    slideCount: number;
    contentSlides: number;
    noteCoverage: number;
  };
}

export interface ProviderReport {
  researchProvider: "built-in" | "external-file";
  imageProvider: "svg-fallback" | "external-overrides" | "mixed";
  researchCardsPath?: string;
  imageOverrideCount: number;
}
