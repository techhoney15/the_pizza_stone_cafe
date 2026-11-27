import { StrictMode } from "react"
import { preload } from "react-dom"
import { createRoot } from "react-dom/client"
import frauncesUrl from "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2?url"
import "./index.css"
import App from "./App.tsx"
import { applyDeviceClass } from "@/lib/device"

applyDeviceClass()
// The display face renders the hero headline, so fetch it alongside the CSS.
preload(frauncesUrl, { as: "font", type: "font/woff2", crossOrigin: "anonymous" })

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
