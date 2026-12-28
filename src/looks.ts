export const LOOK = {
  from: "2026-11-22",
  rotation: ["tanjore-gold", "pichwai-night", "temple-mural", "tanjore-gold", "kalighat-pat", "indian-miniature-painting", "golden-hour"],
} as const;

export function lookFor(n: number, date: string): string | undefined {
  if (date < LOOK.from || n < 1) return undefined;
  return LOOK.rotation[(n - 1) % LOOK.rotation.length];
}
