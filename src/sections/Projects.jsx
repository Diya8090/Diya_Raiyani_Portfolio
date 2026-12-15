import { MotionSection } from "../components/MotionSection"
import { ProjectCard } from "../components/ProjectCard"
import { SectionHeading } from "../components/SectionHeading"
import { projects } from "../data/projects"

export function Projects() {
  const [featuredProject, ...otherProjects] = projects

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-22 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Research & Systems"
          title="Featured projects"
          description="Selected work in AI, machine learning, and full-stack product development. GitHub and live demo links are placeholders until you add the real URLs."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {featuredProject ? (
            <ProjectCard project={featuredProject} featured />
          ) : null}

          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </MotionSection>
    </section>
  )
}
