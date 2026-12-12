import { Film, Page } from "../components"
import { communityNav } from "../content"
import { levelLabel, matchRecord, resolvedSchool, useDrive, voiceLabel } from "../lib"

export function Voices() {
  const { by, records, loading, error } = useDrive()
  const files = by("voices")
  const levels = ["High School", "Undergaduate", "Master's"]
  const used = new Set(files.map((file) => matchRecord(file, records.testimonials)?.students).filter(Boolean))
  const remaining = records.testimonials.filter((item) => !used.has(item.students))

  return (
    <Page
      kicker="Voices"
      title="Testimonials stored with the program."
      lede="Students, undergraduates, and graduate researchers speak about work they did with the laboratory. A written entry is linked when the names match."
      nav={communityNav}
    >
      {loading ? <p className="notice">Loading testimonials…</p> : null}
      {error ? <p className="notice" role="alert">{error}</p> : null}
      {levels.map((level) => {
        const group = files.filter((file) => file.level === level)
        if (!group.length) return null
        return (
          <section key={level} className="library-block">
            <h2>{levelLabel(level)}</h2>
            <div className="voices">
              {group.map((file) => {
                const voice = voiceLabel(file, records)
                return (
                  <Film
                    key={file.path}
                    file={file}
                    kicker={levelLabel(file.level || "Testimonial")}
                    title={voice.people}
                    text={[voice.school, voice.title].filter(Boolean).join(" — ")}
                  />
                )
              })}
            </div>
          </section>
        )
      })}
      {files.some((file) => !levels.includes(file.level || "")) ? (
        <section className="library-block">
          <h2>Other films</h2>
          <div className="voices">
            {files.filter((file) => !levels.includes(file.level || "")).map((file) => {
              const voice = voiceLabel(file, records)
              return <Film key={file.path} file={file} kicker="Testimonial" title={voice.people} text={[voice.school, voice.title].filter(Boolean).join(" — ")} />
            })}
          </div>
        </section>
      ) : null}
      {remaining.length ? (
        <section>
          <h2>Also written down</h2>
          <p className="intro">These entries are in the testimonials document. A local film was not matched to the name, so the recorded link is given instead.</p>
          <div className="studies">
            {remaining.map((item) => (
              <article className="study" key={`${item.students}-${item.url}`}>
                <h3>{item.students}</h3>
                <p className="meta">{resolvedSchool(item, records.studies)}</p>
                <p>{item.title}</p>
                {item.url ? <p><a href={item.url} target="_blank" rel="noreferrer">Open the recorded link</a></p> : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </Page>
  )
}
