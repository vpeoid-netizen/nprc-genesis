import { ArrowUpRight } from "lucide-react"
import { Page } from "../components"
import { researchNav } from "../content"
import { useDrive } from "../lib"

export function Publications() {
  const { records } = useDrive()
  return (
    <Page
      kicker="Publications"
      title="Papers from the center’s record."
      lede="Four journal articles listed in the publications file, including the phytochemical work that began with medicinal plants used by Partido healers."
      nav={researchNav}
    >
      <div className="pubs">
        {records.publications.map((paper) => (
          <article className="pub" key={paper.url}>
            <h3>{paper.title}</h3>
            <p className="meta">{paper.journal}</p>
            <p><a href={paper.url} target="_blank" rel="noreferrer">Read the paper <ArrowUpRight size={16} aria-hidden="true" /></a></p>
          </article>
        ))}
      </div>
    </Page>
  )
}
