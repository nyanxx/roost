import type { RepoSummary } from "@/lib/repos"
import { computeLanguageStats } from "@/lib/stats"

const CHART_TOKENS = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] as const
type ChartToken = (typeof CHART_TOKENS)[number]

/**
 * Background only — the label text itself is rendered in `foreground`, not
 * the chart color. Verified via real OKLCH contrast math during the Epic 10
 * QA pass: chart-colored text on its own 15%-tint background fails AA
 * (~2.6-4.2:1 across the 5 hues, both modes) despite matching DESIGN.md's
 * original badge spec — the tint dilutes the color's own contrast against
 * itself. Foreground-on-tint clears AAA (7:1+) in every case, so color now
 * carries identity only via the swatch/bar below, with text label as the
 * accessible source of truth per DESIGN.md's own "text label, not color
 * alone" rule.
 */
const CHART_BADGE_BG_CLASSES: Record<ChartToken, string> = {
  "chart-1": "bg-chart-1/15",
  "chart-2": "bg-chart-2/15",
  "chart-3": "bg-chart-3/15",
  "chart-4": "bg-chart-4/15",
  "chart-5": "bg-chart-5/15",
}

const CHART_SOLID_BG_CLASSES: Record<ChartToken, string> = {
  "chart-1": "bg-chart-1",
  "chart-2": "bg-chart-2",
  "chart-3": "bg-chart-3",
  "chart-4": "bg-chart-4",
  "chart-5": "bg-chart-5",
}

/**
 * Most-used language across the catalog gets chart-1, next most-used gets
 * chart-2, etc. — a stable mapping so a given language reads the same color
 * on every card and, later, the detail/stats pages (per DESIGN.md Data Display).
 */
export function buildLanguageColorMap(repos: RepoSummary[]): Map<string, string> {
  const ranked = computeLanguageStats(repos)
  const map = new Map<string, string>()
  ranked.forEach((stat, i) => {
    map.set(stat.language, CHART_TOKENS[i % CHART_TOKENS.length])
  })
  return map
}

/**
 * Deterministic fallback for a language that's never any repo's *primary*
 * language (e.g. a secondary language in a repo's full breakdown) and so
 * never earned a spot in the frequency-ranked map above.
 */
function hashToChartToken(language: string): ChartToken {
  let hash = 0
  for (let i = 0; i < language.length; i++) {
    hash = (hash * 31 + language.charCodeAt(i)) | 0
  }
  return CHART_TOKENS[Math.abs(hash) % CHART_TOKENS.length]
}

function resolveToken(language: string, colorMap: Map<string, string>): ChartToken {
  return (colorMap.get(language) as ChartToken | undefined) ?? hashToChartToken(language)
}

/** Tinted pill background for a language badge — pair with `text-foreground`, not chart-colored text. */
export function languageBadgeClass(language: string, colorMap: Map<string, string>): string {
  return CHART_BADGE_BG_CLASSES[resolveToken(language, colorMap)]
}

/** Solid fill — used for stacked-bar segments and small identity swatches (decorative, not text). */
export function languageBarClass(language: string, colorMap: Map<string, string>): string {
  return CHART_SOLID_BG_CLASSES[resolveToken(language, colorMap)]
}
