import { Route, Routes } from "react-router-dom"
import Landing from "./pages/Landing"
import Privacy from "./pages/Privacy"
import Terms from "./pages/Terms"
import NotFound from "./pages/NotFound"
import Catalog from "./pages/Catalog"
import RepoDetail from "./pages/RepoDetail"
import Stats from "./pages/Stats"
import Help from "./pages/Help"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/help" element={<Help />} />
      <Route path="/app" element={<Catalog />} />
      <Route path="/app/repo/:owner/:name" element={<RepoDetail />} />
      <Route path="/app/stats" element={<Stats />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
