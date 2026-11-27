import { lazy } from "react"
import { BrowserRouter, Route, Routes } from "react-router"
import { Layout } from "@/components/layout/Layout"

const Home = lazy(() => import("@/pages/Home"))
const Menu = lazy(() => import("@/pages/Menu"))
const NotFound = lazy(() => import("@/pages/NotFound"))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
