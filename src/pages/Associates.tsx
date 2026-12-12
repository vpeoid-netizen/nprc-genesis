import { Gallery, Page } from "../components"
import { communityNav } from "../content"
import { useDrive } from "../lib"

export function Associates() {
  const { by, loading, error } = useDrive()
  const tour = by("lab-tour")
  const plants = by("plants")
  const prep = by("preparation")
  const other = by("associates")
  return (
    <Page
      kicker="Associates"
      title="The students learning the laboratory."
      lede="The Laboratory Associate Program is how the center trains the people who will keep the laboratory working: orientation in the laboratory, plant collection, and plant preparation."
      nav={communityNav}
    >
      <p>
        Associates learn by being in the room: laboratory orientation, fieldwork to collect plants, and the practical preparation that turns a specimen into a sample. This is how the center prepares the next people to run the work, not an extra activity beside the theses.
      </p>
      {loading ? <p className="notice">Loading photographs…</p> : null}
      {error ? <p className="notice" role="alert">{error}</p> : null}
      <section className="library-block">
        <h2>Laboratory orientation</h2>
        <p className="meta">{tour.length} orientation photographs.</p>
        <Gallery files={tour} aspect="16 / 9" initial={8} dense />
      </section>
      <section className="library-block">
        <h2>Plant collection</h2>
        <p className="meta">{plants.length} photographs of plant collection.</p>
        <Gallery files={plants} aspect="4 / 3" initial={8} dense />
      </section>
      <section className="library-block">
        <h2>Plant preparation</h2>
        <p className="meta">{prep.length} photographs of plant preparation.</p>
        <Gallery files={prep} aspect="3 / 2" initial={8} dense />
      </section>
      {other.length ? (
        <section className="library-block">
          <h2>Other associate photographs</h2>
          <Gallery files={other} aspect="3 / 2" initial={8} />
        </section>
      ) : null}
    </Page>
  )
}
