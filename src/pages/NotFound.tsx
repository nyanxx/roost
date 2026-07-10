import { Link, useLocation } from "react-router-dom"

export default function NotFound() {
  const location = useLocation()
  const isAppRoute = location.pathname.startsWith("/app")

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-xl font-medium">This page doesn't exist.</h1>
      <Link
        to={isAppRoute ? "/app" : "/"}
        className="text-primary underline-offset-4 hover:underline"
      >
        {isAppRoute ? "Back to Catalog" : "Back to Landing"}
      </Link>
    </div>
  )
}
