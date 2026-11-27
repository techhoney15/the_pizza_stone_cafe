import { lazy } from "react"
import { BrowserRouter, Route, Routes } from "react-router"
import { Layout } from "@/components/layout/Layout"
import { MotionProvider } from "@/components/motion/MotionProvider"
import { loadHome, loadMenu, loadNotFound } from "@/lib/routes"

const Home = lazy(loadHome)
const Menu = lazy(loadMenu)
const NotFound = lazy(loadNotFound)

export default function App() {
  return (
    <MotionProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="menu" element={<Menu />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionProvider>
  )
}
