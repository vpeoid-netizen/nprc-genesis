import { useEffect, useRef, useState, type ReactNode } from "react"
import { NavLink, Outlet, useLocation } from "react-router-dom"
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react"
import { communityNav, noteFor, researchNav } from "./content"
import { mediaUrl, thumbUrl } from "./lib"
import type { MediaFile } from "./types"

const NAV = [
  { to: "/", label: "Overview", end: true },
  { to: "/program", label: "Program", end: true },
  { to: "/laboratory", label: "Laboratory", end: true },
  { to: "/research", label: "Research", end: false },
  { to: "/community", label: "Community", end: false },
  { to: "/library", label: "Library", end: true },
]

function Brand() {
  return (
    <NavLink to="/" className="brand" aria-label="GENESIS home">
      <span className="brand-name">
        <strong>GENESIS</strong>
      </span>
    </NavLink>
  )
}

export function Chrome() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })

  useEffect(() => {
    window.scrollTo(0, 0)
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle("nav-open", open)
    return () => document.body.classList.remove("nav-open")
  }, [open])

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      {reduce ? null : <motion.div className="progress" style={{ scaleX }} />}
      <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
        <div className="header-inner">
          <Brand />
          <nav className="nav-desktop" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button type="button" className="menu-button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </header>
      {open ? (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Primary">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
              {item.label}
            </NavLink>
          ))}
          <p className="group-label">Research</p>
          {researchNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>{item.label}</NavLink>
          ))}
          <p className="group-label">Community</p>
          {communityNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>{item.label}</NavLink>
          ))}
        </nav>
      ) : null}
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <h2>GENESIS</h2>
            <p>Generating Equitable Networks for Empowering Science through Infrastructure and Sustainability.</p>
            <p>Natural Products Research Center, Partido State University, Goa, Camarines Sur.</p>
          </div>
          <div>
            <p className="eyebrow">Visit</p>
            <ul>
              <li>Second floor, College of Science building</li>
              <li><a href="mailto:nprc@parsu.edu.ph">nprc@parsu.edu.ph</a></li>
              <li><a href="mailto:natprodlab@parsu.edu.ph">natprodlab@parsu.edu.ph</a></li>
              <li><a href="https://www.facebook.com/ParSUNPRC">ParSUNPRC</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">In this portfolio</p>
            <ul>
              <li><NavLink to="/program">The program</NavLink></li>
              <li><NavLink to="/laboratory">The laboratory</NavLink></li>
              <li><NavLink to="/research">Studies and grants</NavLink></li>
              <li><NavLink to="/library">Full collection</NavLink></li>
            </ul>
          </div>
        </div>
        <div className="wrap legal">
          <p>Grant totals are awarded budgets, not expenditure.</p>
        </div>
      </footer>
    </>
  )
}

export function Page({
  kicker,
  title,
  lede,
  nav,
  children,
}: {
  kicker: string
  title: string
  lede?: ReactNode
  nav?: { to: string; label: string; end?: boolean }[]
  children: ReactNode
}) {
  useEffect(() => {
    document.title = `${title} · GENESIS`
  }, [title])
  return (
    <article>
      <header className="page-hero wrap">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </header>
      {nav ? (
        <div className="wrap">
          <nav className="subnav" aria-label="Section">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
      <div className="page-body wrap">{children}</div>
    </article>
  )
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function altFor(file: MediaFile) {
  if (file.collection === "awards") return `Recognition poster: ${noteFor(file).people}`
  if (file.collection === "schools" || file.collection === "funders" || file.collection === "logos") return `${file.title} logo`
  if (file.collection === "lab-tour") return "Photograph from a laboratory tour at the Natural Products Research Center"
  if (file.collection === "plants") return "Photograph of laboratory associates during plant collection"
  if (file.collection === "preparation") return "Photograph of laboratory associates preparing plant samples"
  return file.title
}

export function Gallery({
  files,
  aspect = "3 / 2",
  initial = 12,
  dense = false,
  showCaption = false,
}: {
  files: MediaFile[]
  aspect?: string
  initial?: number
  dense?: boolean
  showCaption?: boolean
}) {
  const [count, setCount] = useState(initial)
  const [open, setOpen] = useState<number | null>(null)
  const visible = files.slice(0, count)
  if (!files.length) return <p className="empty">No photographs yet.</p>
  return (
    <>
      <div className={dense ? "mosaic dense" : "mosaic"} style={{ ["--aspect" as string]: aspect }}>
        {visible.map((file, index) => (
          <figure className="tile" key={file.path}>
            <button type="button" className="shot" onClick={() => setOpen(index)}>
              <img src={thumbUrl(file.path, 900)} alt={altFor(file)} style={{ aspectRatio: aspect }} loading="lazy" decoding="async" />
            </button>
            {showCaption ? <figcaption>{noteFor(file).people}</figcaption> : null}
          </figure>
        ))}
      </div>
      {count < files.length ? (
        <button type="button" className="button line more" onClick={() => setCount((value) => value + initial)}>
          Show more photographs ({count} of {files.length})
        </button>
      ) : null}
      {open !== null ? (
        <Lightbox files={files} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      ) : null}
    </>
  )
}

function Lightbox({
  files,
  index,
  onIndex,
  onClose,
}: {
  files: MediaFile[]
  index: number
  onIndex: (index: number) => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const file = files[index]
  const note = noteFor(file)
  const large = file.collection === "awards" ? 2000 : 1600

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    dialog.querySelector<HTMLButtonElement>(".icon-button")?.focus()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault()
        onIndex((index + 1) % files.length)
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        onIndex((index - 1 + files.length) % files.length)
      }
    }
    dialog.addEventListener("keydown", onKey)
    return () => dialog.removeEventListener("keydown", onKey)
  }, [files.length, index, onIndex])

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-labelledby="lightbox-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className="lightbox-bar">
        <p>{index + 1} of {files.length}</p>
        <button type="button" className="icon-button" onClick={onClose}>
          <X aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>
      </div>
      <img className="frame" src={thumbUrl(file.path, large)} alt={altFor(file)} />
      <h2 id="lightbox-title" className="sr-only">{note.people}</h2>
      <p><strong>{note.people}</strong></p>
      {note.detail ? <p>{note.detail}</p> : null}
      <div className="lightbox-nav">
        <button type="button" className="icon-button" onClick={() => onIndex((index - 1 + files.length) % files.length)} aria-label="Previous photograph">
          <ChevronLeft aria-hidden="true" />
        </button>
        <a href={mediaUrl(file.path)} target="_blank" rel="noreferrer">View this photograph</a>
        <button type="button" className="icon-button" onClick={() => onIndex((index + 1) % files.length)} aria-label="Next photograph">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </dialog>
  )
}

export function Film({
  file,
  kicker,
  title,
  text,
}: {
  file: MediaFile
  kicker?: string
  title?: string
  text?: string
}) {
  const [playing, setPlaying] = useState(false)
  const [stillFailed, setStillFailed] = useState(false)
  const heading = title || file.title
  const preview = file.watchUrl?.replace(/\/view(?:\?.*)?$/, "/preview")
  const stillId = file.watchUrl?.match(/\/d\/([^/?]+)/)?.[1]
  const still = stillId ? `https://lh3.googleusercontent.com/d/${stillId}=w1280` : ""
  const playLabel = (
    <span className="film-copy">
      {kicker ? <span className="eyebrow">{kicker}</span> : null}
      <strong>{heading}</strong>
      <span className="play-badge">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M8 5v14l11-7z" />
        </svg>
        Play
      </span>
    </span>
  )
  return (
    <figure className="film">
      {playing && preview ? (
        <div className="film-frame">
          <iframe src={preview} title={heading} allow="autoplay; fullscreen" allowFullScreen />
        </div>
      ) : playing ? (
        <video controls autoPlay playsInline preload="metadata" src={mediaUrl(file.path)} aria-label={heading} />
      ) : (
        <button type="button" className={still && !stillFailed ? "film-play has-still" : "film-play"} onClick={() => setPlaying(true)}>
          {still && !stillFailed ? (
            <img src={still} alt="" onError={() => setStillFailed(true)} />
          ) : !file.watchUrl ? (
            <video className="film-still" muted playsInline preload="metadata" src={`${mediaUrl(file.path)}#t=0.1`} aria-hidden="true" />
          ) : null}
          {playLabel}
        </button>
      )}
      {text ? <figcaption>{text}</figcaption> : null}
    </figure>
  )
}

export function DriveNotice({ loading, error }: { loading: boolean; error: string | null }) {
  if (error) return <p className="notice" role="alert">{error} Refresh the page.</p>
  if (loading) return <p className="notice">Loading photographs and videos…</p>
  return null
}

