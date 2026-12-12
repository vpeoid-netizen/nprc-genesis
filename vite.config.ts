import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import { drivePlugin } from "./server/drive.mjs"
import { facebookUpdates } from "./server/updates.mjs"

function updatesPlugin(): Plugin {
  return {
    name: "facebook-updates",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0]
        if (path !== "/api/updates") return next()
        const body = await facebookUpdates()
        res.setHeader("Content-Type", "application/json")
        res.setHeader("Cache-Control", "public, max-age=300")
        res.end(JSON.stringify(body))
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), drivePlugin(), updatesPlugin()],
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4173,
  },
})
