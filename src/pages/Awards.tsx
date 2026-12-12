import { Gallery, Page } from "../components"
import { communityNav, sortAwards } from "../content"
import { useDrive } from "../lib"

export function Awards() {
  const { by, loading, error } = useDrive()
  const files = sortAwards(by("awards"))
  return (
    <Page
      kicker="Awards"
      title="Awards Received"
      lede="Posters for the center’s prizes and presentations. Each caption restates the honor, the people, and the study printed on the poster."
      nav={communityNav}
    >
      {loading ? <p className="notice">Loading awards…</p> : null}
      {error ? <p className="notice" role="alert">{error}</p> : null}
      <Gallery files={files} aspect="1 / 1" initial={12} showCaption />
    </Page>
  )
}
