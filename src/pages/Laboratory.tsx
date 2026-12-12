import { Link } from "react-router-dom"
import { DriveNotice, Film, Gallery, Page } from "../components"
import { capabilities } from "../content"
import { systemCopy, useDrive } from "../lib"

export function Laboratory() {
  const { by, loading, error } = useDrive()
  const film = by("film")[0]
  const systems = by("innovations")
  const tour = by("lab-tour")

  return (
    <Page
      kicker="The laboratory"
      title="A specialized laboratory on the second floor, built to be shared."
      lede="The Bioassay and Potential Drug Screening Research Laboratory is the working home of the Natural Products Research Center, in the College of Science building at Partido State University, Goa."
    >
      <div className="two">
        <div>
          <p className="kicker">What it can do</p>
          <ul className="people">
            {capabilities.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="meta">The appointment system and the inventory system were built in-house to coordinate that shared use.</p>
        </div>
        <div className="card">
          <p className="kicker">Where</p>
          <h2 style={{ fontSize: "2rem" }}>College of Science, Goa, Camarines Sur.</h2>
          <p>Launched with the center in 2023, after the 2021 Commission on Higher Education seed grant. Board of Regents Resolution No. 83 gave the laboratory its institutional home.</p>
          <p className="meta">Center: <a href="mailto:nprc@parsu.edu.ph">nprc@parsu.edu.ph</a><br />Laboratory: <a href="mailto:natprodlab@parsu.edu.ph">natprodlab@parsu.edu.ph</a></p>
        </div>
      </div>

      <section className="section" style={{ paddingBottom: 0 }}>
        <p className="kicker">Program video</p>
        <DriveNotice loading={loading} error={error} />
        {film ? (
          <Film
            file={film}
            kicker="Main video"
            title="GENESIS"
            text="A walk through the work of the center."
          />
        ) : null}
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <p className="kicker">Systems built for the laboratory</p>
        <h2>Appointment and inventory.</h2>
        <div className="systems" style={{ marginTop: 16 }}>
          {systems.map((file) => (
            <Film key={file.path} file={file} kicker="In-house system" title={file.title} text={systemCopy(file.title)} />
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <p className="kicker">Inside the room</p>
        <h2>Laboratory tour.</h2>
        <p className="intro">{tour.length ? `${tour.length} photographs from inside the laboratory.` : "Photographs of the laboratory will appear here."}</p>
        <Gallery files={tour} aspect="16 / 9" initial={8} dense />
        <div className="actions">
          <Link className="button line" to="/community/associates">Plant collection and preparation</Link>
        </div>
      </section>
    </Page>
  )
}
