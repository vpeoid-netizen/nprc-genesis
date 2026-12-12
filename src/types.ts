export type Study = {
  level: "high-school" | "college" | "professional"
  students: string
  school: string
  title: string
}

export type Grant = {
  tier: "professional" | "undergraduate"
  implementers: string[]
  funders: string[]
  amount: number
  title: string
  about: string
}

export type Publication = {
  title: string
  journal: string
  url: string
}

export type Testimonial = {
  students: string
  school: string
  title: string
  url: string
}

export type Records = {
  studies: Study[]
  grants: Grant[]
  publications: Publication[]
  testimonials: Testimonial[]
}

export type MediaFile = {
  path: string
  name: string
  title: string
  ext: string
  kind: "image" | "video" | "document"
  bytes: number
  collection: string
  folder: string
  level?: string
  place?: string
  province?: string
  watchUrl?: string
}

export type Catalog = {
  scannedAt: string
  drive: string
  counts: Record<string, number>
  files: MediaFile[]
}
