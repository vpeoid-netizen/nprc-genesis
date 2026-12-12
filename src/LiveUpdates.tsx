import { useEffect, useId, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useReducedMotion } from "motion/react"

const PAGE = "https://www.facebook.com/ParSUNPRC"

type UpdatePost = { url: string; created?: string }

const seedPosts: UpdatePost[] = [
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02Uv3xPhqLnNqiabgwE87cC7yE9u8tHXu6PDt1Uj7yaWSn9rdTEWbg5x4JQWq4YwE6l" },
  { url: "https://www.facebook.com/reel/1446581264224475/" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid0fM5QbhxwP7gwhQtyfMnsDKo4PjpYSdw3xDDugktgyTVAmehRQWRFpqDrFBaSyMySl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid021jGyTayGz5pW3bWGUWyxsv9ALVGnR31zXb9VzSwEjBVyzYMFGmX1UbEd8YiXZnhcl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02j9TiCEUsZT3NN2SKTA5fBdpCVerqkQqCyx5cSw92yrUfHb1vfCPoR1ESCX6LHuyVl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02yRvsauYJ1n8jaiB25EMtwvf1icNABWKDYyW75u9wUEgJ5RzQE38LLnNK36ASSjv8l" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid0f7kdtytS87pwYWFbZr1aLMaPY75P3aaE59bDGiJNNRSaAxLpi3pTTZPVBSHdbMsTl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid02n1a2sj5BTA614iSFmsDb2oFcSDPcnP6oJ3Q2SEbDZuqNoxznNxv8QNCWszG5syg5l" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid0s5nPcwEBuph3CcPtSQeyEQuns8JqhBAN2mkh65KZPGLgoLNGsVzePHLDaVLMMudDl" },
  { url: "https://www.facebook.com/ParSUNPRC/posts/pfbid05wucQnUbxs7RoQ1A4YgB236dkQJwa3N8zzeHQoz4N5FcDZyhLk2Qat5yoN1aX79gl" },
]

function isVideo(url: string) {
  return /\/reel\/|\/videos\//.test(url)
}

function embedSrc(url: string, width: number) {
  const href = encodeURIComponent(url)
  if (isVideo(url)) {
    return `https://www.facebook.com/plugins/video.php?href=${href}&width=${width}&height=560&show_text=true&autoplay=false`
  }
  return `https://www.facebook.com/plugins/post.php?href=${href}&width=${width}&show_text=true`
}

export function LiveUpdates() {
  const reduce = useReducedMotion()
  const scrollerId = useId()
  const sectionRef = useRef<HTMLElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [posts, setPosts] = useState<UpdatePost[]>(seedPosts)
  const [index, setIndex] = useState(0)
  const [frameWidth, setFrameWidth] = useState(350)

  useEffect(() => {
    const query = window.matchMedia("(min-width: 720px)")
    const apply = () => setFrameWidth(query.matches ? 400 : 350)
    apply()
    query.addEventListener("change", apply)
    return () => query.removeEventListener("change", apply)
  }, [])

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setReady(true)
        observer.disconnect()
      },
      { rootMargin: "240px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let cancel = false
    fetch("/api/updates")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { source?: string; posts?: UpdatePost[] } | null) => {
        if (cancel || !data?.posts?.length) return
        const next = data.posts.filter((post) => typeof post.url === "string" && post.url.startsWith("https://")).slice(0, 10)
        if (!next.length) return
        const same = next.length === seedPosts.length && next.every((post, i) => post.url === seedPosts[i]?.url)
        if (same) return
        setPosts(next)
        setIndex(0)
        if (scrollerRef.current) scrollerRef.current.scrollLeft = 0
      })
      .catch(() => {})
    return () => {
      cancel = true
    }
  }, [])

  useEffect(() => {
    if (reduce || !ready || posts.length < 2) return
    const timer = window.setInterval(() => {
      const el = scrollerRef.current
      if (!el) return
      const step = cardStep(el)
      const last = el.scrollWidth - el.clientWidth - 4
      el.scrollLeft = el.scrollLeft + step >= last ? 0 : el.scrollLeft + step
    }, 10000)
    return () => window.clearInterval(timer)
  }, [reduce, ready, posts.length])

  function cardStep(el: HTMLElement) {
    const card = el.querySelector<HTMLElement>(".update-card")
    return (card?.offsetWidth ?? 340) + 16
  }

  function go(direction: number) {
    const el = scrollerRef.current
    if (!el) return
    const step = cardStep(el)
    const last = Math.max(0, el.scrollWidth - el.clientWidth)
    el.scrollLeft = Math.min(last, Math.max(0, el.scrollLeft + direction * step))
  }

  function onScroll() {
    const el = scrollerRef.current
    if (!el) return
    const step = cardStep(el)
    const next = Math.min(posts.length - 1, Math.max(0, Math.round(el.scrollLeft / step)))
    setIndex(next)
  }

  return (
    <section className="section updates" ref={sectionRef} aria-labelledby="updates-title">
      <div className="wrap">
        <div className="updates-head">
          <div>
            <p className="kicker">Live from the center</p>
            <h2 id="updates-title">Latest updates</h2>
            <p className="intro">
              Articles and photographs from the Natural Products Research Center. The row follows the center's Facebook page.
            </p>
          </div>
          <a className="button line" href={PAGE} target="_blank" rel="noreferrer">
            Facebook page
          </a>
        </div>

        <div className="updates-board">
          <div className="updates-carousel">
            <div className="updates-toolbar">
              <p>
                {index + 1} of {posts.length}
              </p>
              <div className="updates-controls">
                <button type="button" className="icon-button" onClick={() => go(-1)} aria-controls={scrollerId} aria-label="Previous update">
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" className="icon-button" onClick={() => go(1)} aria-controls={scrollerId} aria-label="Next update">
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div
              id={scrollerId}
              className="updates-scroller"
              ref={scrollerRef}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="Articles from the center"
              onScroll={onScroll}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") {
                  event.preventDefault()
                  go(-1)
                }
                if (event.key === "ArrowRight") {
                  event.preventDefault()
                  go(1)
                }
              }}
            >
              {posts.map((post, postIndex) => (
                <article className="update-card" key={post.url}>
                  {ready ? (
                    <iframe
                      title={isVideo(post.url) ? `Video ${postIndex + 1} from the Natural Products Research Center` : `Article ${postIndex + 1} from the Natural Products Research Center`}
                      src={embedSrc(post.url, frameWidth)}
                      loading="lazy"
                      allow="encrypted-media; picture-in-picture; web-share"
                    />
                  ) : (
                    <div className="update-pending" />
                  )}
                  <a href={post.url} target="_blank" rel="noreferrer">
                    Open this post
                  </a>
                </article>
              ))}
            </div>
            <div className="updates-dots" role="tablist" aria-label="Choose an update">
              {posts.map((post, postIndex) => (
                <button
                  key={post.url}
                  type="button"
                  role="tab"
                  aria-label={`Update ${postIndex + 1}`}
                  aria-selected={postIndex === index}
                  onClick={() => {
                    const el = scrollerRef.current
                    if (!el) return
                    el.scrollLeft = postIndex * cardStep(el)
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
