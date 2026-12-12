import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
export const SITE = path.resolve(here, "..")
export const DRIVE = path.resolve(SITE, "..")
const CACHE = path.join(SITE, ".cache", "thumbs")
const THUMB_SCRIPT = path.join(SITE, "scripts", "make_thumb.py")

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"])
const VIDEO_EXT = new Set([".mp4", ".mov", ".m4v", ".webm"])
const DOC_EXT = new Set([".docx", ".pdf"])

const MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".m4v": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".pdf": "application/pdf",
}

function skipName(name) {
  return name.startsWith(".") || name.startsWith("Icon") || name === "node_modules"
}

function sniffKind(abs) {
  let fd
  try {
    fd = fs.openSync(abs, "r")
    const buf = Buffer.alloc(16)
    fs.readSync(fd, buf, 0, 16, 0)
    if (buf.slice(4, 8).toString("ascii") === "ftyp") return "video"
  } catch {
    return null
  } finally {
    if (fd !== undefined) fs.closeSync(fd)
  }
  return null
}

function titleFrom(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[\[\]{}]/g, " ")
    .replace(/_+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function classify(rel, kind) {
  if (rel.startsWith("Awards/") && kind === "image") return "awards"
  if (rel.includes("/Lab Tour/") && kind === "image") return "lab-tour"
  if (rel.includes("/Plant Collections/") && kind === "image") return "plants"
  if (rel.includes("/plant preparation/") && kind === "image") return "preparation"
  if (rel.startsWith("Laboratory Associates/") && kind === "image") return "associates"
  if (rel.startsWith("Catered Schools") && kind === "image") return "schools"
  if (rel.startsWith("Grants/") && kind === "image") return "funders"
  if (rel.startsWith("Logos/") && kind === "image") return "logos"
  if (rel.startsWith("Innovations") && kind === "video") return "innovations"
  if (rel.startsWith("Main Video/") && kind === "video") return "film"
  if (rel.startsWith("Testimonials/") && kind === "video") return "voices"
  if (kind === "document") return "documents"
  if (kind === "image" || kind === "video") return "library"
  return null
}

function placeMeta(rel, collection) {
  const parts = rel.split("/")
  if (collection === "schools" && parts.length >= 4) {
    return { level: parts[1], province: parts[2] }
  }
  if (collection === "voices" && parts.length >= 2) {
    const level = parts[1]
    const place = parts.length >= 4 ? parts[2] : ""
    return { level, place }
  }
  return {}
}

function walk(dir, base, into) {
  let entries
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const entry of entries) {
    if (skipName(entry.name)) continue
    if (base === "" && entry.name === "site") continue
    const abs = path.join(dir, entry.name)
    const rel = base ? `${base}/${entry.name}` : entry.name
    if (entry.isDirectory()) {
      walk(abs, rel, into)
      continue
    }
    if (!entry.isFile()) continue
    const ext = path.extname(entry.name).toLowerCase()
    let kind = null
    if (IMAGE_EXT.has(ext)) kind = "image"
    else if (VIDEO_EXT.has(ext)) kind = "video"
    else if (DOC_EXT.has(ext)) kind = "document"
    else {
      const sniffed = sniffKind(abs)
      if (sniffed) kind = sniffed
    }
    if (!kind) continue
    const collection = classify(rel, kind)
    if (!collection) continue
    const stat = fs.statSync(abs)
    into.push({
      path: rel,
      name: entry.name,
      title: titleFrom(entry.name),
      ext: ext || (kind === "video" ? ".mp4" : ""),
      kind,
      bytes: stat.size,
      collection,
      folder: path.posix.dirname(rel) === "." ? "" : path.posix.dirname(rel),
      ...placeMeta(rel, collection),
    })
  }
}

let catalogCache = { at: 0, body: null }

export function buildCatalog() {
  const now = Date.now()
  if (catalogCache.body && now - catalogCache.at < 1500) return catalogCache.body
  const files = []
  walk(DRIVE, "", files)
  files.sort((a, b) => a.path.localeCompare(b.path, "en"))
  const counts = {}
  for (const file of files) counts[file.collection] = (counts[file.collection] || 0) + 1
  const body = { scannedAt: new Date().toISOString(), drive: path.basename(DRIVE), counts, files }
  catalogCache = { at: now, body }
  return body
}

function resolveInside(rel) {
  if (!rel || rel.includes("\0")) return null
  const abs = path.resolve(DRIVE, rel)
  const root = path.resolve(DRIVE)
  if (abs !== root && !abs.startsWith(root + path.sep)) return null
  const relNorm = path.relative(root, abs)
  if (relNorm === "site" || relNorm.startsWith(`site${path.sep}`)) return null
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return null
  return abs
}

function mimeFor(abs, fallbackExt) {
  const ext = path.extname(abs).toLowerCase() || fallbackExt
  if (MIME[ext]) return MIME[ext]
  if (sniffKind(abs) === "video") return "video/mp4"
  return "application/octet-stream"
}

function serveFile(abs, req, res, mime, downloadName) {
  const stat = fs.statSync(abs)
  res.setHeader("Accept-Ranges", "bytes")
  res.setHeader("Content-Type", mime)
  res.setHeader("Cache-Control", "public, max-age=3600")
  if (downloadName) {
    res.setHeader("Content-Disposition", `attachment; filename="${downloadName.replace(/"/g, "")}"`)
  }
  const range = req.headers.range
  if (range) {
    const match = /bytes=(\d*)-(\d*)/.exec(range)
    if (!match) {
      res.statusCode = 416
      res.setHeader("Content-Range", `bytes */${stat.size}`)
      res.end()
      return
    }
    let start = match[1] ? Number.parseInt(match[1], 10) : 0
    let end = match[2] ? Number.parseInt(match[2], 10) : Math.min(start + 8 * 1024 * 1024 - 1, stat.size - 1)
    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= stat.size) {
      res.statusCode = 416
      res.setHeader("Content-Range", `bytes */${stat.size}`)
      res.end()
      return
    }
    end = Math.min(end, stat.size - 1)
    res.statusCode = 206
    res.setHeader("Content-Range", `bytes ${start}-${end}/${stat.size}`)
    res.setHeader("Content-Length", String(end - start + 1))
    fs.createReadStream(abs, { start, end }).pipe(res)
    return
  }
  res.statusCode = 200
  res.setHeader("Content-Length", String(stat.size))
  fs.createReadStream(abs).pipe(res)
}

function ensureThumb(rel, width) {
  const abs = resolveInside(rel)
  if (!abs) return null
  const ext = path.extname(abs).toLowerCase()
  const sniffed = !ext && sniffKind(abs)
  if (!IMAGE_EXT.has(ext) && !sniffed) return null
  const stat = fs.statSync(abs)
  const key = crypto.createHash("sha1").update(`${rel}|${width}`).digest("hex").slice(0, 24)
  const dest = path.join(CACHE, `${key}.jpg`)
  fs.mkdirSync(CACHE, { recursive: true })
  if (!fs.existsSync(dest) || fs.statSync(dest).mtimeMs < stat.mtimeMs) {
    const result = spawnSync("python3", [THUMB_SCRIPT, abs, dest, String(width)], { encoding: "utf8" })
    if (result.status !== 0 || !fs.existsSync(dest)) return null
  }
  return dest
}

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.statusCode = status
  res.setHeader("Content-Type", type)
  res.end(body)
}

export function handleDrive(req, res, next) {
  const url = new URL(req.url || "/", "http://127.0.0.1")
  if (url.pathname === "/api/catalog") {
    send(res, 200, JSON.stringify(buildCatalog()), "application/json; charset=utf-8")
    return
  }
  if (url.pathname === "/thumb") {
    const rel = url.searchParams.get("p") || ""
    const width = Math.min(2400, Math.max(320, Number.parseInt(url.searchParams.get("w") || "1200", 10) || 1200))
    const thumb = ensureThumb(rel, width)
    if (!thumb) {
      send(res, 404, "Thumbnail unavailable")
      return
    }
    res.statusCode = 200
    res.setHeader("Content-Type", "image/jpeg")
    res.setHeader("Cache-Control", "public, max-age=86400")
    fs.createReadStream(thumb).pipe(res)
    return
  }
  if (url.pathname.startsWith("/media/")) {
    let rel = ""
    try {
      rel = decodeURIComponent(url.pathname.slice("/media/".length))
    } catch {
      send(res, 400, "Bad path")
      return
    }
    const abs = resolveInside(rel)
    if (!abs) {
      send(res, 404, "File not found")
      return
    }
    const ext = path.extname(abs).toLowerCase()
    const download = DOC_EXT.has(ext) ? path.basename(abs) : ""
    serveFile(abs, req, res, mimeFor(abs, ".mp4"), download)
    return
  }
  next()
}

export function drivePlugin() {
  const attach = (server) => {
    server.middlewares.use((req, res, next) => handleDrive(req, res, next))
  }
  return {
    name: "genesis-drive",
    configureServer: attach,
    configurePreviewServer: attach,
  }
}
