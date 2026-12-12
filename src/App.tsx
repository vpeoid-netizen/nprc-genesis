import { Route, Routes } from "react-router-dom"
import { Chrome } from "./components"
import { Associates } from "./pages/Associates"
import { Awards } from "./pages/Awards"
import { Community } from "./pages/Community"
import { Grants } from "./pages/Grants"
import { Home } from "./pages/Home"
import { Laboratory } from "./pages/Laboratory"
import { Library, Missing } from "./pages/Library"
import { Program } from "./pages/Program"
import { Publications } from "./pages/Publications"
import { Research } from "./pages/Research"
import { Voices } from "./pages/Voices"

export default function App() {
  return (
    <Routes>
      <Route element={<Chrome />}>
        <Route index element={<Home />} />
        <Route path="program" element={<Program />} />
        <Route path="laboratory" element={<Laboratory />} />
        <Route path="research" element={<Research />} />
        <Route path="research/publications" element={<Publications />} />
        <Route path="research/grants" element={<Grants />} />
        <Route path="community" element={<Community />} />
        <Route path="community/voices" element={<Voices />} />
        <Route path="community/awards" element={<Awards />} />
        <Route path="community/associates" element={<Associates />} />
        <Route path="library" element={<Library />} />
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  )
}
