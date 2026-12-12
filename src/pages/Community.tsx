import { Page } from "../components"
import { communityNav } from "../content"
import { sameSchool, thumbUrl, useDrive } from "../lib"
import type { MediaFile, Study } from "../types"

function studyCount(file: MediaFile, studies: Study[]) {
  return studies.filter((study) => sameSchool(file.title, study.school)).length
}

export function Community() {
  const { records, by, loading, error } = useDrive()
  const schools = by("schools")
  const groups = new Map<string, Map<string, MediaFile[]>>()
  for (const file of schools) {
    const level = file.level || "Schools"
    const province = file.province || "Other"
    if (!groups.has(level)) groups.set(level, new Map())
    const provinces = groups.get(level)!
    if (!provinces.has(province)) provinces.set(province, [])
    provinces.get(province)!.push(file)
  }
  const unmatched = [...new Set(records.studies.map((study) => study.school).filter(Boolean))].filter(
    (school) => !schools.some((file) => sameSchool(file.title, school)),
  )

  return (
    <Page
      kicker="Community"
      title="Schools and universities served."
      lede="Crests of the high schools, colleges, and universities that have worked with the center. A study count appears when the name matches the investigations list. The program summary counts 18 educational institutions in all."
      nav={communityNav}
    >
      {loading ? <p className="notice">Loading schools…</p> : null}
      {error ? <p className="notice" role="alert">{error}</p> : null}
      {[...groups.entries()].map(([level, provinces]) => (
        <section key={level} className="library-block">
          <h2>{/university|college/i.test(level) ? "Universities and colleges" : /high/i.test(level) ? "High schools" : level}</h2>
          {[...provinces.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([province, files]) => (
            <div key={province}>
              <p className="kicker">{province}</p>
              <div className="schools">
                {files.map((file) => {
                  const count = studyCount(file, records.studies)
                  return (
                    <article className="school" key={file.path}>
                      <img src={thumbUrl(file.path, 360)} alt={`${file.title} logo`} />
                      <p>{file.title}</p>
                      {count > 0 ? <p className="count">{count} {count === 1 ? "study" : "studies"} in the list</p> : <p className="count">Partner institution</p>}
                    </article>
                  )
                })}
              </div>
            </div>
          ))}
        </section>
      ))}
      {unmatched.length ? (
        <section>
          <h2>Also in the investigations list</h2>
          <p className="intro">These schools appear in the study records and do not have a crest shown above.</p>
          <ul className="team">
            {unmatched.map((school) => <li key={school}>{school}</li>)}
          </ul>
        </section>
      ) : null}
    </Page>
  )
}
