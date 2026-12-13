import { useEffect, useState } from "react"
import raw from "./generated/records.json"
import type { Catalog, MediaFile, Records, Study, Testimonial } from "./types"

export const records = raw as Records

export function mediaUrl(rel: string) {
  return `/media/${rel.split("/").map(encodeURIComponent).join("/")}`
}

export function thumbUrl(rel: string, width = 1200) {
  if (import.meta.env.DEV) return `/thumb?p=${encodeURIComponent(rel)}&w=${width}`
  const folder = width <= 700 ? "thumbs" : "media"
  return `/${folder}/${rel.split("/").map(encodeURIComponent).join("/")}`
}

export function peso(amount: number) {
  return `₱${amount.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export function pesoShort(amount: number) {
  if (amount >= 1_000_000) {
    const text = (amount / 1_000_000).toFixed(2).replace(/0$/, "")
    return `₱${text} million`
  }
  return peso(amount)
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

export function levelLabel(level: string) {
  if (level === "high-school") return "High school"
  if (level === "college") return "College"
  if (level === "professional") return "Professional"
  if (/under/i.test(level)) return "Undergraduate"
  if (/master/i.test(level)) return "Master’s"
  if (/high/i.test(level)) return "High school"
  return level
}

export function voiceLevelLabel(level: string) {
  if (/master/i.test(level)) return "Professional"
  if (/under/i.test(level)) return "College/University Students"
  if (/high/i.test(level)) return "High School Students"
  return levelLabel(level)
}

const STOP = new Set([
  "national",
  "high",
  "school",
  "university",
  "college",
  "campus",
  "state",
  "main",
  "the",
  "and",
  "for",
  "memorial",
  "pilot",
  "science",
  "center",
  "education",
  "medical",
])

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bpsu\b/g, "partido state university")
    .replace(/\bcbsua\b/g, "central bicol state university of agriculture")
    .replace(/\bagri culture\b/g, "agriculture")
    .replace(/&/g, " and ")
}

export function tokens(value: string) {
  return fold(value)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2 && !STOP.has(token))
}

function editDistanceClose(a: string, b: string) {
  if (a === b) return true
  if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5) return false
  let i = 0
  let j = 0
  let edits = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1
      j += 1
      continue
    }
    edits += 1
    if (edits > 1) return false
    if (a.length > b.length) i += 1
    else if (b.length > a.length) j += 1
    else {
      i += 1
      j += 1
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1
}

export function sameSchool(a: string, b: string) {
  const left = tokens(a)
  const right = tokens(b)
  if (!left.length || !right.length) return false
  const [small, large] = left.length <= right.length ? [left, right] : [right, left]
  const allIn = small.every((token) => large.some((other) => editDistanceClose(token, other)))
  if (!allIn) return false
  if (small.length === 1 && large.length > 1) return editDistanceClose(small[0], large[0])
  return true
}

function significant(value: string) {
  return fold(value)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 4 && !STOP.has(token))
}

function peopleOverlap(fileBlob: string, people: string) {
  const persons = people.split(/,|&|\band\b/i).map((part) => part.trim()).filter(Boolean)
  return persons.some((person) => {
    const parts = significant(person)
    if (!parts.length) return false
    const surname = parts[parts.length - 1]
    const given = parts[0]
    const surnameHit = fileBlob.includes(surname) || parts.some((part) => fileBlob.split(/[^a-z0-9]+/).some((bit) => editDistanceClose(bit, surname) || editDistanceClose(bit, part)))
    if (parts.length >= 2 && fileBlob.includes(given) && surnameHit) return true
    return surname.length >= 4 && surnameHit
  })
}

export function matchRecord<T extends { students: string }>(file: MediaFile, rows: T[]) {
  const blob = fold(`${file.path} ${file.title}`)
  const hits = rows.filter((row) => peopleOverlap(blob, row.students))
  if (hits.length === 1) return hits[0]
  const tighter = hits.filter((row) => {
    const given = significant(row.students)[0]
    return given ? blob.includes(given) : false
  })
  return tighter.length === 1 ? tighter[0] : null
}

export function voiceLabel(file: MediaFile, data: Records = records) {
  const spoken = matchRecord(file, data.testimonials)
  const study = spoken ? null : matchRecord(file, data.studies)
  const title = spoken?.title || study?.title || ""
  const people = spoken?.students || study?.students || file.title
  const school = spoken ? resolvedSchool(spoken, data.studies) : study?.school || file.place || ""
  return { people, school, title }
}

export function resolvedSchool(item: Testimonial, studies: Study[]) {
  if (item.school && item.school !== item.students && /school|university|college|campus|psu|cbsua/i.test(item.school)) {
    return item.school
  }
  const hit = studies.find((study) => peopleOverlap(fold(item.students), study.students) || peopleOverlap(fold(study.students), item.students))
  return hit?.school || item.school
}

export function useDrive() {
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    fetch(import.meta.env.DEV ? "/api/catalog" : "/catalog.json")
      .then((response) => {
        if (!response.ok) throw new Error("The collection could not be loaded.")
        return response.json() as Promise<Catalog>
      })
      .then((data) => {
        if (active) setCatalog(data)
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "The collection could not be loaded.")
      })
    return () => {
      active = false
    }
  }, [])

  const files = catalog?.files ?? []
  const by = (collection: string) => files.filter((file) => file.collection === collection)
  return { catalog, files, by, error, loading: !catalog && !error, records }
}

export function grantKicker(title: string, tier: string) {
  if (/pilihealth/i.test(title)) return "PiliHealth"
  if (/vegan leather/i.test(title)) return "Banana-peel vegan leather"
  if (/mosquito/i.test(title)) return "Plant-based mosquito control"
  if (/sapinit/i.test(title)) return "Sapinit pomace"
  if (/agta tabangnon|pagbubulong/i.test(title)) return "Agta Tabangnon medicinal plants"
  if (/bioassay/i.test(title)) return "Laboratory establishment"
  if (/creeping cucumber/i.test(title)) return "Creeping cucumber"
  return tier === "undergraduate" ? "Undergraduate grant" : "Research grant"
}

export function systemCopy(title: string) {
  if (/appointment/i.test(title)) {
    return "Schedules shared use of the laboratory so students, faculty, and visiting researchers can book time in the laboratory."
  }
  if (/inventory/i.test(title)) {
    return "Tracks laboratory materials so reagents and equipment can be stewarded across many projects."
  }
  return "An in-house system developed for the shared laboratory."
}
