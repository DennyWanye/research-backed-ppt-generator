export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "deck";
}

export function summarizeTitle(value: string, maxLength = 80): string {
  return value.length > maxLength ? `${value.slice(0, maxLength - 1)}…` : value;
}

export function titleStrength(title: string): boolean {
  const cjkCount = (title.match(/[\u3400-\u9fff]/g) ?? []).length;
  return /[,:;?：；？]/.test(title) || title.length >= 18 || cjkCount >= 10;
}
