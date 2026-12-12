import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { drivePlugin } from "./server/drive.mjs"

export default defineConfig({
  plugins: [react(), drivePlugin()],
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4173,
  },
})
