import { ExternalLink } from "lucide-react"
import { GitHubIcon } from "./BrandIcons"
import { motion, useReducedMotion } from "framer-motion"
import { ProjectVisual } from "./ProjectVisual"

export function ProjectCard({ project }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.25 }}
      className="glass group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div className={`relative h-44 bg-linear-to-br ${project.accent}`}>
        <ProjectVisual type={project.visual} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-snow">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-mist">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] tracking-wide text-cyan"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.github}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-snow transition hover:border-electric/50 hover:bg-electric/10"
            {...(project.github === "#"
              ? { "aria-disabled": true, onClick: (event) => event.preventDefault() }
              : { target: "_blank", rel: "noreferrer" })}
          >
            <GitHubIcon size={16} />
            GitHub
          </a>
          <a
            href={project.liveDemo}
            className="inline-flex items-center gap-2 rounded-full bg-electric/90 px-4 py-2 text-sm font-medium text-ink transition hover:bg-cyan"
            {...(project.liveDemo === "#"
              ? { "aria-disabled": true, onClick: (event) => event.preventDefault() }
              : { target: "_blank", rel: "noreferrer" })}
          >
            <ExternalLink size={16} aria-hidden="true" />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  )
}
