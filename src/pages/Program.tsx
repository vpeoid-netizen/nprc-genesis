import { Link } from "react-router-dom"
import { Page } from "../components"

const measures = [
  ["Initial investment", "₱4,500,000.00"],
  ["Total research funding awarded", "₱24,901,712.05"],
  ["Funding relative to initial investment", "5.53×"],
  ["Research grants awarded", "7"],
  ["Educational institutions served", "18"],
  ["Research investigations supported", "80"],
  ["High school investigations", "51"],
  ["Undergraduate investigations", "26"],
  ["Professional and graduate investigations", "3"],
  ["Clients served since 2025", "1,939"],
  ["Research publications", "4"],
] as const

export function Program() {
  return (
    <Page
      kicker="The program"
      title="From a Missing Laboratory to a Thriving Research Ecosystem"
      lede={<em>How one researcher's challenge became an institutional solution that is expanding access to scientific discovery.</em>}
    >
      <div className="prose">
        <p>
          In 2021, Partido State University lacked a specialized laboratory for natural products research. Five years later, that limitation has given rise to an institutional research center, a multimillion-peso research portfolio, and a shared scientific facility serving researchers from 18 educational institutions.
        </p>
        <p>
          This is the story of <strong>GENESIS</strong>—an initiative built on the belief that access to scientific discovery should not be determined by geography or institutional resources.
        </p>

        <section className="chapter">
          <h2>It started with a question</h2>
          <p>
            In 2021, Engr. Kier P. Gasga sought to investigate the scientific potential of medicinal plants used by traditional healers in the Partido District of Camarines Sur.
          </p>
          <p>The plants were here. The knowledge was here. The laboratory was not.</p>
          <p>
            Partido State University lacked the specialized instruments, reagents, and facilities necessary to conduct phytochemical investigations. Students and researchers faced similar challenges, often relying on laboratories outside the province or the Bicol Region to complete their experimental work.
          </p>
          <p>
            Sending samples elsewhere could address the immediate needs of a research project, but it would do little to change the circumstances of the next researcher.
          </p>
          <p>
            Instead of simply finding another laboratory, the initiative pursued a more enduring solution: <strong>building local scientific capacity.</strong>
          </p>
        </section>

        <section className="chapter">
          <h2>Building something that would outlast a grant</h2>
          <p>
            In 2021, the Commission on Higher Education (CHED), through its Institutional Development and Innovation Grant, awarded ₱4.5 million for the establishment of the Bioassay and Potential Drug Screening Research Laboratory (BPDSRL).
          </p>
          <p>
            The investment brought specialized instruments, analytical capabilities, and experimental research opportunities closer to the communities that needed them.
          </p>
          <p>
            But establishing a laboratory was only the beginning. Ensuring that it would continue to operate beyond its initial funding required institutional commitment.
          </p>
          <p>
            In 2023, the laboratory was formally launched, and the University Board of Regents institutionalized the Natural Products Research Center (NPRC) through Resolution No. 83, s. 2023.
          </p>
          <p>
            What began as a response to a single research challenge had become a permanent part of the University's research infrastructure.
          </p>
        </section>

        <section className="chapter">
          <h2>From one research question to many possibilities</h2>
          <p>
            The establishment of the laboratory opened new avenues for scientific investigation. Researchers gained access to facilities for sample preparation, extraction, phytochemical characterization, moisture analysis, and selected biological assays.
          </p>
          <p>
            As capabilities expanded and additional research grants were secured, so did the scope of scientific inquiry.
          </p>
          <p>
            Research initiatives now explore medicinal plants and indigenous healing knowledge, functional food ingredients from pili and sapinit, sustainable biomaterials from banana peels, and plant-based mosquito control solutions for flood-prone communities.
          </p>
          <p>
            The investigation that first inspired the establishment of the laboratory eventually resulted in published research. More importantly, it created the conditions for many other investigations to begin.
          </p>
        </section>

        <section className="chapter">
          <h2>Opening the doors to others</h2>
          <p>
            GENESIS was developed not merely to strengthen the research capacity of Partido State University, but also to make that capacity accessible to others.
          </p>
          <p>
            By December 2026, the laboratory had supported <strong>80 research investigations from 18 educational institutions</strong>, including Philippine Science High School–Bicol Region Campus, Daraga National High School, Central Bicol State University of Agriculture, and De La Salle University.
          </p>
          <p>
            Its services have supported high school students undertaking their first scientific investigations, undergraduate students completing their theses, and faculty and postgraduate researchers pursuing advanced scientific work.
          </p>
          <p>Since 2025, the laboratory has recorded 1,939 clients served.</p>
          <p>
            To facilitate shared access, the center developed its own digital appointment and inventory management systems, enabling more efficient scheduling, resource utilization, and laboratory operations.
          </p>
          <p>
            A facility established to address an institutional limitation has become a shared scientific resource that extends well beyond the University's boundaries.
          </p>
        </section>

        <section className="chapter">
          <h2>Five years of measurable transformation</h2>
          <div className="ledger">
            <table>
              <caption className="sr-only">Five years of measurable transformation</caption>
              <thead>
                <tr>
                  <th scope="col">Indicator</th>
                  <th scope="col">Accomplishment</th>
                </tr>
              </thead>
              <tbody>
                {measures.map(([indicator, accomplishment]) => (
                  <tr key={indicator}>
                    <th scope="row">{indicator}</th>
                    <td>{accomplishment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Beyond these figures is a fundamental shift in what researchers can accomplish within their own communities.</p>
          <p>Scientific opportunities that once depended on access to distant institutions are now available locally.</p>
        </section>

        <section className="chapter">
          <h2>Developing scientists, not just conducting science</h2>
          <p>Research infrastructure creates its greatest value when it develops people.</p>
          <p>
            Through supervised laboratory access, technical assistance, and research mentorship, GENESIS enables students to gain practical experience in experimental design, laboratory procedures, scientific investigation, and research interpretation.
          </p>
          <p>
            Its Laboratory Associate Program extends learning beyond the completion of individual research projects, providing opportunities for continued laboratory immersion and skills development.
          </p>
          <p>
            Student research has also progressed toward external funding. A ₱75,000 undergraduate research grant from the Department of Science and Technology–Philippine Council for Health Research and Development supports an investigation into the scientific potential of creeping cucumber.
          </p>
          <p>
            These experiences demonstrate how access to research infrastructure, combined with mentorship, can transform students from users of scientific knowledge into contributors to its advancement.
          </p>
        </section>

        <section className="chapter">
          <h2>The people behind the transformation</h2>
          <p>
            GENESIS is led by Engr. Kier P. Gasga, founding director of the Natural Products Research Center and head of the Bioassay and Potential Drug Screening Research Laboratory.
          </p>
          <p>
            Its research initiatives are advanced through collaborations with Dr. Niño R. Rebuya, Joenel R. Dizon, Rogel A. Navarro Jr., Dominic R. Adan, Jean Kimberly A. Moralejo, and Kaite U. Palmes.
          </p>
          <p>Dominic R. Adan and Jamille R. Albeus are recipients of the externally funded undergraduate research grant.</p>
          <p>
            The initiative is sustained by the collective contributions of research collaborators, faculty advisers, laboratory personnel, and student associates, whose work translates institutional investment into meaningful scientific opportunities.
          </p>
        </section>

        <section className="chapter">
          <h2>Making scientific access sustainable</h2>
          <p>Establishing a laboratory requires investment. Keeping it accessible requires a system.</p>
          <p>
            GENESIS addresses this challenge through institutionalization, diversified research funding, shared facility utilization, digital resource management, and continuous human resource development.
          </p>
          <p>
            Together, these mechanisms support the long-term operation of the laboratory while addressing the recurring demands of scientific research—from equipment maintenance and reagent replenishment to quality assurance and safe laboratory practices.
          </p>
          <p>
            Sustainability is therefore not treated as an activity that follows project completion. It is an integral part of how the center operates and grows.
          </p>
        </section>

        <section className="chapter">
          <h2>Looking ahead: 2027–2028</h2>
          <p>The next phase of GENESIS focuses on consolidating its gains and expanding its impact.</p>
          <p>
            Priorities include strengthening equipment reliability, ensuring reagent availability, enhancing quality management systems, developing technical competencies, and sustaining or expanding the reach of its laboratory services.
          </p>
          <p>
            The center will further strengthen the Laboratory Associate Program, expand institutional partnerships, and improve the monitoring of research access, equipment utilization, service turnaround, and user engagement.
          </p>
          <p>
            Future research initiatives will also advance validated analytical protocols, scientific publications, product prototypes, and appropriate technology transfer.
          </p>
          <p>
            Ultimately, GENESIS seeks to demonstrate a replicable model through which universities with limited research resources can build, share, and sustain specialized scientific infrastructure.
          </p>
        </section>

        <section className="chapter">
          <h2>Beyond the laboratory</h2>
          <p>
            The most significant achievement of GENESIS is not simply that Partido State University now has a laboratory it once lacked.
          </p>
          <p>
            It is that an institutional limitation has been transformed into an opportunity for hundreds of researchers, students, and aspiring scientists.
          </p>
          <p>
            What began with one researcher's search for a laboratory has become a platform for scientific collaboration, capacity development, and discovery.
          </p>
          <p className="pull">
            <strong>The laboratory was built to answer one research question. GENESIS ensures that generations of researchers will have a place to answer their own.</strong>
          </p>
        </section>
      </div>

      <div className="actions">
        <Link className="button" to="/research/grants">Grant by grant</Link>
        <Link className="button line" to="/laboratory">The laboratory</Link>
      </div>
    </Page>
  )
}
