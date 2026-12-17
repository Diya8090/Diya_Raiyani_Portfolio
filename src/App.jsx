import { BackgroundEffects } from "./components/BackgroundEffects"
import { BootSequence } from "./components/BootSequence"
import { CustomCursor } from "./components/CustomCursor"
import { Footer } from "./components/Footer"
import { Navbar } from "./components/Navbar"
import { achievements } from "./data/achievements"
import { navLinks } from "./data/nav"
import { useActiveSection } from "./hooks/useActiveSection"
import { About } from "./sections/About"
import { Achievements } from "./sections/Achievements"
import { Contact } from "./sections/Contact"
import { Experience } from "./sections/Experience"
import { Hero } from "./sections/Hero"
import { Projects } from "./sections/Projects"
import { Skills } from "./sections/Skills"

const sectionIds = [
  ...navLinks.map((link) => link.id),
  ...(achievements.length > 0 ? ["achievements"] : []),
]

export default function App() {
  const activeId = useActiveSection(sectionIds)

  return (
    <>
      <BootSequence />
      <CustomCursor />
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-electric focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <BackgroundEffects />
      <Navbar activeId={activeId === "achievements" ? "experience" : activeId} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        {achievements.length > 0 ? <Achievements /> : null}
        <Contact />
      </main>
      <Footer />
    </>
  )
}
