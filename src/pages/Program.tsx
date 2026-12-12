import { Link } from "react-router-dom"
import { Page } from "../components"
import { chapters, collaborators, stages } from "../content"
import { peso, pesoShort, useDrive } from "../lib"

export function Program() {
  const { records } = useDrive()
  const total = records.grants.reduce((sum, grant) => sum + grant.amount, 0)
  const highSchool = records.studies.filter((study) => study.level === "high-school").length
  const college = records.studies.filter((study) => study.level === "college").length
  const professional = records.studies.filter((study) => study.level === "professional").length

  return (
    <Page
      kicker="The program"
      title="From a missing laboratory to a shared center."
      lede="A study of medicinal plants in Partido could not be done at the university. This is how that gap became a specialized laboratory, a permanent center, and a place other schools can use."
    >
      <div className="prose">
        {chapters.map((chapter) => (
          <section className="chapter" key={chapter.heading}>
            <h2>{chapter.heading}</h2>
            {chapter.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>

      <div className="stats" style={{ borderRadius: 20, overflow: "hidden", marginTop: 36 }}>
        <div className="stat"><strong>{pesoShort(total)}</strong><span>Awarded across {records.grants.length} grants</span></div>
        <div className="stat"><strong>{records.studies.length}</strong><span>{highSchool} high school, {college} college, {professional} professional</span></div>
        <div className="stat"><strong>{records.publications.length}</strong><span>Journal papers in the publications list</span></div>
      </div>

      <section className="section" style={{ paddingBottom: 0 }}>
        <p className="kicker">The same path, in five steps</p>
        <div className="stages">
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
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <p className="kicker">Named collaborators</p>
        <h2>The people named in the program summary.</h2>
        <p className="intro">Engr. Kier P. Gasga initiated the program. He is founding director of the center and head of the laboratory. These are the research collaborators the summary names beside him.</p>
        <ul className="team">
          {collaborators.map((person) => <li key={person}>{person}</li>)}
        </ul>
        <p className="meta">Dominic R. Adan and Jamille R. Albeus are the undergraduate grant recipients. Faculty advisers, laboratory personnel, and student associates are part of the same ecosystem.</p>
        <p className="meta">Awarded total recorded in the grants file: {peso(total)}.</p>
        <div className="actions">
          <Link className="button" to="/research/grants">Grant by grant</Link>
          <Link className="button line" to="/laboratory">The laboratory</Link>
        </div>
      </section>
    </Page>
  )
}
