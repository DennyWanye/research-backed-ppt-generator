import { LanguageCode } from "../types";

const CJK_PATTERN = /[\u3040-\u30ff\u3400-\u9fff]/;

export function inferLanguage(input: string): LanguageCode {
  return CJK_PATTERN.test(input) ? "zh-CN" : "en-US";
}

export function isChinese(language: LanguageCode): boolean {
  return language === "zh-CN";
}

export function localize(language: LanguageCode, zh: string, en: string): string {
  return isChinese(language) ? zh : en;
}
