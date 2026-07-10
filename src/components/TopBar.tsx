import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/Logo"

interface TopBarProps {
  onDisconnect: () => void
}

export function TopBar({ onDisconnect }: TopBarProps) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-6">
          <Link to="/app" className="flex items-center gap-2 font-mono text-lg font-medium text-primary">
            <Logo className="size-5" />
            <span className="text-foreground">Roost</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link to="/app" className="hover:text-foreground">
              Catalog
            </Link>
            <Link to="/app/stats" className="hover:text-foreground">
              Profile/Stats
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">Connected</span>
          <Button variant="outline" size="sm" onClick={onDisconnect}>
            Disconnect
          </Button>
        </div>
      </div>
    </header>
  )
}
