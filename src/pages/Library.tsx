import { useEffect } from "react"
import { Film, Gallery } from "../components"
import { formatBytes, mediaUrl, systemCopy, useDrive, voiceLabel } from "../lib"
import type { MediaFile } from "../types"

const sections: { collection: string; title: string }[] = [
  { collection: "film", title: "Program film" },
  { collection: "innovations", title: "In-house systems" },
  { collection: "awards", title: "Awards Received" },
  { collection: "lab-tour", title: "Laboratory orientation" },
  { collection: "plants", title: "Plant collection" },
  { collection: "preparation", title: "Plant preparation" },
  { collection: "associates", title: "Laboratory associates" },
  { collection: "voices", title: "Testimonials" },
  { collection: "schools", title: "Schools and universities" },
  { collection: "funders", title: "Funding partners" },
  { collection: "logos", title: "Center marks" },
  { collection: "documents", title: "Records" },
  { collection: "library", title: "Further material" },
]

function recordTitle(file: MediaFile) {
  const name = file.name.toLowerCase()
  if (name.includes("publication")) return "Publications"
  if (name.includes("stud")) return "List of studies conducted"
  if (name.includes("testimonial")) return "Testimonials"
  if (name.includes("grant")) return "Research grants"
  if (name.includes("genesis") || name.includes("portfolio") || name.includes("porfolio")) return "Program summary"
  return file.title
}

function filmTitle(file: MediaFile) {
  if (file.collection === "film") return "GENESIS"
  if (file.collection === "voices") return voiceLabel(file).people
  return file.title
}

function filmText(file: MediaFile) {
  if (file.collection === "innovations") return systemCopy(file.title)
  if (file.collection === "voices") {
    const voice = voiceLabel(file)
    return [voice.school, voice.title].filter(Boolean).join(" — ")
  }
  if (file.collection === "film") return "The program film."
  return undefined
}

export function Library() {
  const { files, loading, error } = useDrive()
  useEffect(() => {
    document.title = "Collection · GENESIS"
  }, [])

  return (
    <article>
      <header className="page-hero wrap">
        <p className="kicker">Collection</p>
        <h1>The full record of GENESIS.</h1>
        <p className="lede">
          Photographs, films, posters, school crests, and the written records of the program, gathered in one place.
        </p>
      </header>
      <div className="page-body wrap">
        {loading ? <p className="notice">Loading the collection…</p> : null}
        {error ? <p className="notice" role="alert">{error}</p> : null}
        {sections.map((section) => {
          const group = files.filter((file) => file.collection === section.collection)
          if (!group.length) return null
          const images = group.filter((file) => file.kind === "image")
          const videos = group.filter((file) => file.kind === "video")
          const docs = group.filter((file) => file.kind === "document")
          return (
            <section className="library-block" key={section.collection}>
              <h2>{section.title}</h2>
              {images.length ? <Gallery files={images} aspect={section.collection === "awards" ? "1 / 1" : "3 / 2"} initial={8} dense showCaption={section.collection === "awards"} /> : null}
              {videos.length ? (
                <div className="voices" style={{ marginTop: images.length ? 12 : 0 }}>
                  {videos.map((file) => (
                    <Film key={file.path} file={file} kicker={section.title} title={filmTitle(file)} text={filmText(file)} />
                  ))}
                </div>
              ) : null}
              {docs.length ? (
                <div className="doc-list" style={{ marginTop: 12 }}>
                  {docs.map((file) => (
                    <a className="doc-link" key={file.path} href={mediaUrl(file.path)}>
                      {recordTitle(file)}
                      <span>{formatBytes(file.bytes)}</span>
                    </a>
                  ))}
                </div>
              ) : null}
            </section>
          )
        })}
      </div>
    </article>
  )
}

export function Missing() {
  useEffect(() => {
    document.title = "Not found · GENESIS"
  }, [])
  return (
    <article className="page-hero wrap">
      <p className="kicker">Missing page</p>
      <h1>That page is not in the portfolio.</h1>
      <p className="lede"><a href="/">Return to the overview</a></p>
    </article>
  )
}
