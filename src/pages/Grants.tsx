import { Page } from "../components"
import { researchNav } from "../content"
import { grantKicker, peso, thumbUrl, useDrive } from "../lib"
import type { Grant, MediaFile } from "../types"

export function GrantCard({ grant, total, logos }: { grant: Grant; total: number; logos: MediaFile[] }) {
  const matched = logos.filter((logo) =>
    grant.funders.some((funder) => {
      const left = funder.toLowerCase()
      const right = logo.title.toLowerCase()
      return left.includes(right) || right.includes(left)
    }),
  )
  return (
    <article className="card">
      <p className="kicker">{grant.tier === "undergraduate" ? "Undergraduate grant" : grantKicker(grant.title, grant.tier)}</p>
      <h3>{grant.title}</h3>
      <p className="amount">{peso(grant.amount)}</p>
      <div className="meter" aria-hidden="true"><span style={{ width: `${(grant.amount / total) * 100}%` }} /></div>
      <p>{grant.about}</p>
      <p className="meta">{grant.funders.join(" · ")}</p>
      <ul className="people">
        {grant.implementers.map((person) => <li key={person}>{person}</li>)}
      </ul>
      {matched.length ? (
        <div className="logos-inline">
          {matched.map((logo) => (
            <img key={logo.path} src={thumbUrl(logo.path, 280)} alt={`${logo.title} logo`} />
          ))}
        </div>
      ) : null}
    </article>
  )
}

export function Grants() {
  const { records, by, loading, error } = useDrive()
  const total = records.grants.reduce((sum, grant) => sum + grant.amount, 0)
  const logos = by("funders")
  return (
    <Page
      kicker="Grants"
      title={peso(total)}
      lede="Seven awards in the grants record, from the 2021 laboratory grant to later work on materials, foods, medicinal plants, and mosquito control. Amounts are awarded budgets."
      nav={researchNav}
    >
      {loading ? <p className="notice">Loading funding partners…</p> : null}
      {error ? <p className="notice" role="alert">{error}</p> : null}
      <div className="cards">
        {records.grants.map((grant) => (
          <GrantCard key={grant.title} grant={grant} total={total} logos={logos} />
        ))}
      </div>
    </Page>
  )
}
