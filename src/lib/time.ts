const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 60 * 60 * 1000],
  ["month", 30 * 24 * 60 * 60 * 1000],
  ["week", 7 * 24 * 60 * 60 * 1000],
  ["day", 24 * 60 * 60 * 1000],
  ["hour", 60 * 60 * 1000],
  ["minute", 60 * 1000],
]

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" })

export function formatRecency(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  for (const [unit, ms] of UNITS) {
    if (diff >= ms) {
      return rtf.format(-Math.round(diff / ms), unit)
    }
  }
  return rtf.format(0, "minute")
}
