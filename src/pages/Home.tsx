import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { DriveNotice, Film, Gallery, Reveal } from "../components"
import { LiveUpdates } from "../LiveUpdates"
import {
  HERO_FIELD,
  HERO_LAB,
  LOGO_LAB,
  LOGO_NPRC,
  LOGO_PARSU,
  acronym,
  noteFor,
  sortAwards,
  stages,
} from "../content"
import { levelLabel, mediaUrl, peso, systemCopy, thumbUrl, useDrive, voiceLabel, voiceLevelLabel } from "../lib"
import type { MediaFile } from "../types"
import { GrantCard } from "./Grants"

const heroSlides = [
  {
    src: thumbUrl(HERO_LAB, 1600),
    alt: "Students and staff during a laboratory orientation at the Natural Products Research Center",
    caption: "Laboratory orientation. College of Science, Goa.",
  },
  {
    src: thumbUrl(HERO_FIELD, 1600),
    alt: "Laboratory associates collecting plants on the Partido State University campus",
    caption: "Plant collection with associates. College of Science, Goa.",
  },
]

function HeroSlideshow({ awards }: { awards: MediaFile[] }) {
  const reduce = useReducedMotion()
  const slides = useMemo(() => {
    const posters = awards.map((file) => ({
      src: thumbUrl(file.path, 1600),
      alt: `Recognition poster: ${noteFor(file).people}`,
      caption: noteFor(file).people,
    }))
    return [...heroSlides, ...posters]
  }, [awards])
  const [index, setIndex] = useState(0)
  const count = slides.length
  const slide = slides[index] ?? slides[0]

  useEffect(() => {
    if (reduce || count < 2) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [reduce, count])

  useEffect(() => {
    if (count < 2) return
    const next = slides[(index + 1) % count]
    const image = new Image()
    image.src = next.src
  }, [count, index, slides])

  if (!slide) return null

  return (
    <figure className="hero-photos">
      <div className="hero-slideshow" aria-roledescription="slideshow" aria-label="Photographs from the center">
        <AnimatePresence initial={false}>
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 1.05, ease: [0.4, 0, 0.2, 1] }}
          />
        </AnimatePresence>
      </div>
      <figcaption className="caption">
        <span className="sr-only">{index + 1} of {count}. </span>
        {slide.caption}
      </figcaption>
    </figure>
  )
}

export function Home() {
  const { records, by, loading, error } = useDrive()
  const total = records.grants.reduce((sum, grant) => sum + grant.amount, 0)
  const systems = by("innovations")
  const film = by("film")[0]
  const schools = by("schools").slice(0, 8)
  const awards = sortAwards(by("awards")).slice(0, 3)
  const voiceLevels = ["High School", "Undergaduate", "Master's"]
  const voiceGroups = voiceLevels.map((level) => ({
    level,
    files: by("voices").filter((file) => file.level === level).slice(0, 2),
  }))

  const figures: CountFigure[] = [
    { end: total / 1_000_000, kind: "money", label: "In grant awards" },
    { end: 1939, kind: "int", label: "Clients served since 2025" },
    { end: records.studies.length, kind: "int", label: "Investigations supported" },
    { end: 18, kind: "int", label: "Educational institutions" },
    { end: systems.length || 2, kind: "int", label: "In-house digital systems" },
  ]

  return (
    <>
      <section className="hero">
        <svg className="node-field" viewBox="0 0 600 600" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="150" cy="210" r="70" />
            <circle cx="300" cy="120" r="36" />
            <circle cx="430" cy="250" r="84" />
            <circle cx="250" cy="390" r="48" />
            <circle cx="120" cy="430" r="28" />
            <path d="M210 180 L270 140 M330 145 L360 200 M390 320 L290 410 M200 250 L160 400" />
          </g>
        </svg>
        <div className="wrap hero-grid">
          <div>
            <div className="hero-logos">
              <img src={mediaUrl(LOGO_PARSU)} alt="Partido State University" />
              <img src={mediaUrl(LOGO_NPRC)} alt="Natural Products Research Center" />
              <img src={mediaUrl(LOGO_LAB)} alt="Bioassay and Potential Drug Screening Research Laboratory" />
            </div>
            <p className="kicker">Partido State University</p>
            <h1>GENESIS</h1>
            <p className="expansion">Generating Equitable Networks for Empowering Science through Infrastructure and Sustainability</p>
            <p className="deck">From zero to shared natural products research infrastructure.</p>
            <p className="summary">
              In 2021 the university had no specialized laboratory for natural products research. GENESIS built one, made it a permanent center, and opened it to students and researchers across Bicol.
            </p>
            <div className="actions">
              <Link className="button light" to="/program">Read the program <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link className="button ghost" to="/laboratory">See the laboratory</Link>
            </div>
          </div>
          <HeroSlideshow awards={awards} />
        </div>
      </section>

      <CountingFigures figures={figures} />

      <LiveUpdates />

      <section className="section">
        <div className="wrap acronym-grid">
          <Reveal>
            <p className="kicker">The name</p>
            <ol className="acronym">
              {acronym.map(([letter, rest]) => (
                <li key={letter + rest}><b>{letter}</b>{rest}</li>
              ))}
            </ol>
          </Reveal>
          <Reveal>
            <h2>A laboratory the region can share.</h2>
            <p className="intro">
              Partido has a long practice of plant medicine and a public university. What it did not have, in 2021, was the specialized laboratory, the reagents, and the trained routine required to study them. GENESIS is the program that closed that gap and kept the door open.
            </p>
            <p className="intro">
              The seed was ₱4.5 million from the Commission on Higher Education. By December 2026 the award portfolio was {peso(total)}. Since 2025 the laboratory has served 1,939 clients, and {records.studies.length} investigations have been supported.
            </p>
            <Link className="text-link" to="/program">How the program was built <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <p className="kicker">Five stages</p>
          <h2>From a missing laboratory to a center.</h2>
          <div className="stages" style={{ marginTop: 24 }}>
            {stages.map((stage) => (
              <article className="stage" key={stage.n}>
                <em>{stage.n}</em>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">The laboratory</p>
          <div className="split">
            <div>
              <h2>Bioassay and Potential Drug Screening Research Laboratory.</h2>
              <p className="intro">Second floor, College of Science building. The specialized laboratory dries and extracts samples, runs phytochemical screens and moisture analysis, and supports selected enzyme-inhibition assays when reagents are on hand.</p>
              <div className="actions">
                <Link className="button" to="/laboratory">Tour the laboratory</Link>
              </div>
            </div>
            <div>
              <DriveNotice loading={loading} error={error} />
              {film ? (
                <Film
                  file={film}
                  kicker="Program video"
                  title="GENESIS"
                  text="From the first grant to the shared laboratory."
                />
              ) : null}
            </div>
          </div>
          {systems.length ? (
            <div className="systems" style={{ marginTop: 18 }}>
              {systems.map((file) => (
                <Film key={file.path} file={file} kicker="In-house system" title={file.title} text={systemCopy(file.title)} />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <p className="kicker">Grants</p>
          <h2>{peso(total)} awarded across {records.grants.length} grants.</h2>
          <p className="intro">These are awarded budgets. They measure funding mobilized, not money already spent and not income.</p>
          <div className="cards" style={{ marginTop: 22 }}>
            {records.grants.slice(0, 3).map((grant) => (
              <GrantCard key={grant.title} grant={grant} total={total} logos={by("funders")} />
            ))}
          </div>
          <div className="actions">
            <Link className="button line" to="/research/grants">All grants</Link>
            <Link className="text-link" to="/research">Studies behind the work <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">Who it serves</p>
          <h2>Schools and universities in the shared laboratory.</h2>
          <p className="intro">
            The work runs from high school projects to professional studies. These are schools and universities that have worked with the center.
          </p>
          <DriveNotice loading={loading} error={error} />
          <div className="schools" style={{ marginTop: 18 }}>
            {schools.map((school) => (
              <article className="school" key={school.path}>
                <img src={thumbUrl(school.path, 320)} alt={`${school.title} logo`} />
                <p>{school.title}</p>
              </article>
            ))}
          </div>
          <div className="actions">
            <Link className="button line" to="/community">The full network</Link>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <p className="kicker">Recognition</p>
          <h2>Awards Received</h2>
          <div style={{ marginTop: 18 }}>
            <Gallery files={awards} aspect="1 / 1" initial={3} showCaption />
          </div>
          <div className="actions">
            <Link className="button line" to="/community/awards">All awards</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">In their words</p>
          <h2>Students who used the laboratory.</h2>
          {voiceGroups.map((group) => (
            <div className="voice-group" key={group.level}>
              <h3>{voiceLevelLabel(group.level)}</h3>
              <div className="voices">
                {group.files.map((file) => {
                  const voice = voiceLabel(file, records)
                  return (
                    <Film
                      key={file.path}
                      file={file}
                      kicker={voiceLevelLabel(file.level || "")}
                      title={voice.people}
                      text={[voice.school, voice.title].filter(Boolean).join(" — ")}
                    />
                  )
                })}
              </div>
            </div>
          ))}
          <div className="actions">
            <Link className="button line" to="/community/voices">All testimonials</Link>
            <Link className="text-link" to="/community/associates">Laboratory associates <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap split">
          <div>
            <p className="kicker">2027–2028</p>
            <h2>Keep the laboratory open, and make the model portable.</h2>
            <p className="intro">
              The next two years are about maintenance, reagents, quality, and skill. The reach since 2025, 1,939 clients, is the baseline. The longer aim is a shared-laboratory pattern other universities can use.
            </p>
            <Link className="button" to="/program">Read the full account</Link>
          </div>
          <div className="card">
            <p className="kicker">A sample of the work</p>
            <ul className="people">
              {records.studies.slice(0, 4).map((study) => (
                <li key={study.title}>{study.title}</li>
              ))}
            </ul>
            <p className="meta">{levelLabel(records.studies[0]?.level || "")} studies.</p>
            <Link className="text-link" to="/research">Browse all {records.studies.length} studies</Link>
          </div>
        </div>
      </section>
    </>
  )
}

type CountFigure = {
  end: number
  kind: "money" | "int"
  label: string
}

function formatCount(value: number, kind: CountFigure["kind"]) {
  if (kind === "money") return `₱${value.toFixed(1)} million`
  return Math.round(value).toLocaleString("en-US")
}

function CountingFigures({ figures }: { figures: CountFigure[] }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section className="stats home-figures" ref={ref} aria-label="Program figures">
      {figures.map((figure) => (
        <CountingStat key={figure.label} figure={figure} active={inView} reduce={Boolean(reduce)} />
      ))}
    </section>
  )
}

function CountingStat({
  figure,
  active,
  reduce,
}: {
  figure: CountFigure
  active: boolean
  reduce: boolean
}) {
  const [value, setValue] = useState(reduce ? figure.end : 0)
  const finished = useRef(reduce)

  useEffect(() => {
    if (!active || finished.current) return
    if (reduce) {
      setValue(figure.end)
      finished.current = true
      return
    }
    let frame = 0
    const start = performance.now()
    const duration = 1700
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      setValue(figure.end * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
      else finished.current = true
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, figure.end, reduce])

  const shown = formatCount(value, figure.kind)
  const finalText = `${formatCount(figure.end, figure.kind)}+`

  return (
    <div className="stat">
      <strong aria-label={finalText}>
        <span aria-hidden="true">
          {shown}
          <span className="plus">+</span>
        </span>
      </strong>
      <span>{figure.label}</span>
    </div>
  )
}
