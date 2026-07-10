import { Button } from "@/components/ui/button"

interface ErrorNoticeProps {
  message: string
  onRetry: () => void
}

export function ErrorNotice({ message, onRetry }: ErrorNoticeProps) {
  return (
    <div className="space-y-3 rounded-lg border border-border p-4 text-sm">
      <p>{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Retry
      </Button>
    </div>
  )
}
