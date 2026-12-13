import type { MediaFile } from "./types"

export const HERO_LAB = "Laboratory Associates/Lab Tour/IMG_5470.JPG"
export const HERO_FIELD = "Laboratory Associates/Plant Collections/dji_export_20261209_171501_1796807701308_editor.jpg"
export const LOGO_PARSU = "Logos/Partido State University.png"
export const LOGO_NPRC = "Logos/Natural Products Research Center.png"
export const LOGO_LAB = "Logos/NPRC Laboratory.png"

export const acronym = [
  ["G", "enerating"],
  ["E", "quitable"],
  ["N", "etworks for"],
  ["E", "mpowering"],
  ["S", "cience through"],
  ["I", "nfrastructure and"],
  ["S", "ustainability"],
] as const

export const stages = [
  {
    n: "01",
    title: "Name the gap",
    text: "In 2021, an investigation of medicinal plants used by traditional healers in the Partido District found a more basic problem. Partido State University had no specialized laboratory, instruments, or reagents for phytochemical work.",
  },
  {
    n: "02",
    title: "Build the laboratory",
    text: "A Commission on Higher Education Institutional Development and Innovation Grant of ₱4.5 million established the Bioassay and Potential Drug Screening Research Laboratory.",
  },
  {
    n: "03",
    title: "Make it permanent",
    text: "In 2023, Board of Regents Resolution No. 83 created the Natural Products Research Center, so the laboratory would belong to the university and not to a single project.",
  },
  {
    n: "04",
    title: "Share the capacity",
    text: "The laboratory opened to high school students, undergraduates, graduate researchers, and professionals from other institutions. New grants and two in-house systems widened what that shared laboratory could hold.",
  },
  {
    n: "05",
    title: "Train the next researchers",
    text: "The Laboratory Associate Program brings students through orientation, plant collection, and plant preparation, so the center can renew its own scientific skill.",
  },
]

export const capabilities = [
  "Sample drying",
  "Extraction",
  "Centrifugation",
  "Qualitative and quantitative phytochemical screening",
  "Moisture analysis",
  "Selected enzyme-inhibition assays, when reagents are available",
]

export const collaborators = [
  "Dr. Niño R. Rebuya",
  "Joenel R. Dizon",
  "Rogel A. Navarro Jr.",
  "Dominic R. Adan",
  "Jean Kimberly A. Moralejo",
  "Kaite U. Palmes",
]

export const awardOrder = [
  "Gasga_2.jpg",
  "Gasga_1.jpg",
  "Palmes.jpg",
  "Plopenio & Torres.jpg",
  "Atole.jpg",
  "Encinas, Formalejo, & Bohayo.jpg",
  "Adan & Albeus.jpg",
  "Adan, Dizon, Navarro, & Gasga.jpg",
  "Palmes, Picaso, & Torres.jpg",
  "Clarianes, Encinas, Fuentes, Orcine, & Pardinas.jpg",
  "Benavidez.jpg",
  "Rabino & Martinez.jpg",
]

export const awardNotes: Record<string, { people: string; detail: string }> = {
  "Gasga_2.jpg": {
    people: "Engr. Kier P. Gasga",
    detail:
      "Director, Natural Products Research Center. 1st place in oral research presentation and 1st place in the research poster, professional category, 2026 Bicol PULSE Health Research Contests. Best Paper and Best Presenter, Biodiversity and Biological Sciences track, 6th International Multidisciplinary Conference on Engineering and Technology, Education, Management and Development Studies, Camarines Sur Polytechnic Colleges. Study: ontogenetic variation of phenolic composition and antioxidant activity of Clitoria ternatea L. flowers.",
  },
  "Gasga_1.jpg": {
    people: "Engr. Kier P. Gasga",
    detail:
      "1st place, poster competition, and 2nd place, oral presentation, professional category, 2024 Bicol PULSE Health Research Contests, Bicol Consortium for Health Research and Development. Finalist, research poster contest, 18th Philippine National Health Research System Week. Study: acetylcholinesterase inhibition of Myosotis sylvatica.",
  },
  "Palmes.jpg": {
    people: "Kaite U. Palmes",
    detail:
      "ParSU BS Biology alumna. 1st place, best scientific poster, Biological Sciences Research Poster Colloquium 2026. Finalist, scientific poster, 2026 Luzon Regional Scientific Meeting, National Academy of Science and Technology. 2nd place in both oral and poster presentation, student category, 2026 Bicol PULSE. Undergraduate thesis on tagbak (Alpinia elegans) rhizome extracts.",
  },
  "Plopenio & Torres.jpg": {
    people: "Kwinzy Jannah E. Plopenio and Myra A. Torres",
    detail:
      "ParSU BS Biology alumnae. 2nd place, best scientific poster, Biological Sciences Research Poster Colloquium 2026. Finalist, oral research presentation, student category, 2026 Bicol PULSE. Undergraduate thesis on katmon (Dillenia philippinensis) leaves and fruit extracts.",
  },
  "Atole.jpg": {
    people: "Amiel DC. Atole",
    detail:
      "CBSUA BS Agroforestry alumnus. 1st place, e-poster competition, and 3rd place, virtual oral presentation, undergraduate category, Science and Technology Excellence Awards 2026. Best in Thesis. Undergraduate thesis on pili (Canarium ovatum) testa as a potential bio-herbicide against Singapore daisy (Sphagneticola trilobata).",
  },
  "Encinas, Formalejo, & Bohayo.jpg": {
    people: "Lady Bless V. Encinas, Danica Joy P. Formalejo, and Allen P. Bohayo",
    detail:
      "ParSU BS Biology alumni. 3rd place, best scientific poster, Biological Sciences Research Poster Colloquium 2026. Undergraduate thesis on bucacao (Moeroris amara) leaf extract with lemon peel essence in a gel hand sanitizer against multi-resistant skin pathogens.",
  },
  "Adan & Albeus.jpg": {
    people: "Dominic R. Adan and Jamille R. Albeus",
    detail:
      "ParSU BS Biology alumni. Grantees, DOST-PCHRD Undergraduate Thesis Grant in Natural Products, 2024. 2nd place, best scientific poster, BS Biology 4th Year Research Poster Exhibit and Presentation, Partido State University. Thesis on the in vitro hypoglycemic capacity of creeping cucumber (Melothria pendula L.) fruit extracts.",
  },
  "Adan, Dizon, Navarro, & Gasga.jpg": {
    people: "Dominic R. Adan, Joenel R. Dizon, Rogel T. Navarro, and Engr. Kier P. Gasga",
    detail:
      "Finalist, oral research presentation, professional category, 2026 Bicol PULSE Health Research Contests. Study: traditional plant-based health practices for dengue prevention and management in selected flood-prone communities along the Bicol River, an ethnobotanical survey identified on the poster as Project 5, Bicol RISER.",
  },
  "Palmes, Picaso, & Torres.jpg": {
    people: "Kaite U. Palmes, Maria Gwendylla D. Picaso, and Myra A. Torres",
    detail:
      "ParSU BS Biology alumnae. 2nd place, Spark-Up Innovation Competition, Partido State University Silyab Technology Business Incubation. Product-based innovation: CocoCraft Leather.",
  },
  "Clarianes, Encinas, Fuentes, Orcine, & Pardinas.jpg": {
    people: "Krisleen Rose Clarianes, Lady Bless Encinas, Jessa Fuentes, Mery France Orcine, and Lea Pardiñas",
    detail:
      "ParSU BS Biology alumnae. 6th place, Spark-Up Innovation Competition, Partido State University Silyab Technology Business Incubation. Product-based innovation: Amaressence Gel.",
  },
  "Benavidez.jpg": {
    people: "Trisha Benavidez",
    detail:
      "Laboratory associate. Overall champion, tertiary level, 3rd Regional Biota Biology Quiz Bee, Biology Teachers Association Bicol Chapter, with Team A: Daniel Victor Mendoza, Jayve Alcera, and Miguel Jodelver Ras, coached by Dr. Darwin Garbeles.",
  },
  "Rabino & Martinez.jpg": {
    people: "Ma. Krizziah Rabino and Judy Martinez",
    detail:
      "Laboratory associates. 2nd runner-up, tertiary level, 3rd Regional Biota Biology Quiz Bee, Biology Teachers Association Bicol Chapter, with Team B: Christian Amat and Lolit Oliver, coached by Mr. Kejay Ron Hufancia.",
  },
}

export function noteFor(file: MediaFile) {
  return awardNotes[file.name] ?? { people: file.title, detail: "" }
}

export function sortAwards(files: MediaFile[]) {
  return [...files].sort((a, b) => {
    const ai = awardOrder.indexOf(a.name)
    const bi = awardOrder.indexOf(b.name)
    if (ai === -1 && bi === -1) return a.name.localeCompare(b.name)
    if (ai === -1) return 1
    if (bi === -1) return -1
    return ai - bi
  })
}

export const researchNav = [
  { to: "/research", label: "Studies", end: true },
  { to: "/research/publications", label: "Publications", end: true },
  { to: "/research/grants", label: "Grants", end: true },
]

export const communityNav = [
  { to: "/community", label: "Schools", end: true },
  { to: "/community/voices", label: "Voices", end: true },
  { to: "/community/awards", label: "Awards", end: true },
  { to: "/community/associates", label: "Associates", end: true },
]
