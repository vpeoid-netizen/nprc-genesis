import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { Page } from "../components"
import { researchNav } from "../content"
import { levelLabel, useDrive } from "../lib"

const LEVELS = [
  { id: "all", label: "All" },
  { id: "high-school", label: "High school" },
  { id: "college", label: "College" },
  { id: "professional", label: "Professional" },
] as const

export function Research() {
  const { records } = useDrive()
  const [query, setQuery] = useState("")
  const [level, setLevel] = useState<(typeof LEVELS)[number]["id"]>("all")
  const [school, setSchool] = useState("all")
  const schools = useMemo(
    () => [...new Set(records.studies.map((study) => study.school).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [records.studies],
  )
  const shown = records.studies.filter((study) => {
    if (level !== "all" && study.level !== level) return false
    if (school !== "all" && study.school !== school) return false
    const blob = `${study.title} ${study.students} ${study.school}`.toLowerCase()
    return blob.includes(query.trim().toLowerCase())
  })

  return (
    <Page
      kicker="Research"
      title={`${records.studies.length} investigations in the shared laboratory.`}
      lede="High school projects, undergraduate theses, and professional studies recorded in the investigations list. Search by student, school, or title."
      nav={researchNav}
    >
      <div className="filters">
        <label className="search">
          <span className="sr-only">Search studies</span>
          <Search size={18} aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search studies" />
        </label>
        <label>
          <span className="sr-only">Filter by school</span>
          <select value={school} onChange={(event) => setSchool(event.target.value)}>
            <option value="all">All schools</option>
            {schools.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <div className="chips" role="group" aria-label="Level">
          {LEVELS.map((item) => (
            <button key={item.id} type="button" aria-pressed={level === item.id} onClick={() => setLevel(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <p className="meta" aria-live="polite">Showing {shown.length} of {records.studies.length}</p>
      {shown.length === 0 ? <p className="empty">No studies match that search.</p> : null}
      <div className="studies">
        {shown.map((study) => (
          <article className="study" key={`${study.level}-${study.students}-${study.title}`}>
            <p className="kicker">{levelLabel(study.level)}</p>
            <h3>{study.title || study.students}</h3>
            {study.title ? <p className="meta">{study.students}</p> : null}
            <p className="meta">{study.school}</p>
          </article>
        ))}
      </div>
    </Page>
  )
}
