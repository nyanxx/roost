import { cn } from "@/lib/utils"
import { languageBarClass } from "@/lib/languageColors"

export interface LanguageShare {
  language: string
  percent: number
  count?: number
}

interface LanguageBreakdownProps {
  entries: LanguageShare[]
  colorMap: Map<string, string>
}

export function LanguageBreakdown({ entries, colorMap }: LanguageBreakdownProps) {
  if (entries.length === 0) {
    return <p className="text-sm text-muted-foreground">No language data available.</p>
  }

  return (
    <div className="space-y-3">
      <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted">
        {entries.map((entry) => (
          <div
            key={entry.language}
            className={cn(languageBarClass(entry.language, colorMap))}
            style={{ width: `${entry.percent}%` }}
            title={`${entry.language}: ${entry.percent.toFixed(1)}%`}
          />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
        {entries.map((entry) => (
          <li key={entry.language} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn("size-1.5 rounded-full", languageBarClass(entry.language, colorMap))}
            />
            <span className="font-mono">{entry.language}</span>
            <span className="text-muted-foreground">
              {entry.percent.toFixed(1)}%
              {entry.count !== undefined && ` · ${entry.count} repo${entry.count === 1 ? "" : "s"}`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
