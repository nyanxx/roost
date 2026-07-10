interface LogoProps {
  className?: string
}

/**
 * The "perch arc" mark from DESIGN.md's Logo Direction: a small solid circle
 * (a single repo, settled safely) resting beneath a minimal open arc (a
 * non-literal roof/perch canopy). Two elements only, single color via
 * `currentColor` so it inherits text color like any other icon.
 */
export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M8 15a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="23" r="4" fill="currentColor" />
    </svg>
  )
}
