import { ExternalLink, Layers } from "lucide-react"
import { GitHubIcon } from "./BrandIcons"
import { MagneticButton } from "./MagneticButton"
import { ProjectVisual } from "./ProjectVisual"
import { TiltCard } from "./TiltCard"

function isValidUrl(url) {
  return Boolean(url && url !== "#")
}

export function ProjectCard({ project, featured = false }) {
  const hasGithub = isValidUrl(project.github)
  const hasDemo = isValidUrl(project.liveDemo)

  return (
    <TiltCard
      maxTilt={featured ? 4 : 6}
      className={`group flex h-full flex-col rounded-3xl ${
        featured ? "lg:col-span-3" : ""
      }`}
    >
      <div
        className={`flex h-full flex-col ${
          featured ? "lg:grid lg:grid-cols-[1.02fr_1fr]" : ""
        }`}
      >
        {/* Layered Parallax Visual Stage */}
        <div
          className={`relative overflow-hidden bg-linear-to-br ${project.accent} ${
            featured ? "min-h-60 lg:min-h-full" : "h-48"
          }`}
        >
          <ProjectVisual type={project.visual} />

          <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#05070f]/75 px-3 py-1 backdrop-blur-md">
            <Layers size={12} className="text-cyan" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.18em] text-snow uppercase">
              {featured ? "Featured AI System" : project.shortTitle}
            </span>
          </div>
        </div>

        {/* Project Dossier Content */}
        <div className={`flex flex-1 flex-col ${featured ? "p-7 sm:p-8" : "p-6"}`}>
          <h3
            className={`font-display font-semibold text-snow ${
              featured ? "text-2xl sm:text-[1.65rem]" : "text-xl"
            }`}
          >
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-mist sm:text-[0.94rem]">
            {project.description}
          </p>

          {project.highlights?.length ? (
            <ul className="mt-4 space-y-1.5 border-t border-white/8 pt-4">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-snow/85 sm:text-sm"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan shadow-[0_0_8px_#22d3ee]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {project.technologies?.length ? (
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 font-mono text-[11px] tracking-wide text-cyan transition hover:border-cyan/45 hover:bg-cyan/10"
                >
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}

          {hasGithub || hasDemo ? (
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              {hasGithub ? (
                <MagneticButton
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  strength={0.18}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-4 py-2 text-sm text-snow transition hover:border-electric/60 hover:bg-electric/12"
                >
                  <GitHubIcon size={16} />
                  GitHub
                </MagneticButton>
              ) : null}

              {hasDemo ? (
                <MagneticButton
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  strength={0.18}
                  className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-electric to-cyan px-4 py-2 text-sm font-semibold text-ink shadow-[0_0_20px_rgba(59,158,255,0.28)] transition hover:shadow-[0_0_28px_rgba(34,211,238,0.45)]"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  Live Demo
                </MagneticButton>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </TiltCard>
  )
}
