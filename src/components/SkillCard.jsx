import {
  Brain,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react"
import { TiltCard } from "./TiltCard"

const icons = {
  languages: Code2,
  "ai-ml": Brain,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
}

const clusterAccents = {
  languages: "rgba(59, 158, 255, 0.2)",
  "ai-ml": "rgba(34, 211, 238, 0.22)",
  frontend: "rgba(139, 124, 255, 0.2)",
  backend: "rgba(59, 158, 255, 0.2)",
  databases: "rgba(34, 211, 238, 0.18)",
  tools: "rgba(139, 124, 255, 0.18)",
}

export function SkillCard({
  category,
  index,
  isHighlighted,
  isDimmed,
  onHoverStart,
  onHoverEnd,
}) {
  const Icon = icons[category.id] ?? Code2
  const glowColor = clusterAccents[category.id] ?? "rgba(34, 211, 238, 0.18)"

  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`h-full transition-opacity duration-300 ${
        isDimmed ? "opacity-55" : "opacity-100"
      }`}
    >
      <TiltCard
        className={`h-full rounded-2xl p-6 transition-transform duration-300 ${
          isHighlighted ? "ring-1 ring-cyan/45" : ""
        }`}
        maxTilt={7}
        glowColor={glowColor}
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/30 bg-linear-to-br from-electric/20 to-violet/15 text-cyan shadow-[0_0_24px_rgba(59,158,255,0.2)]">
              <Icon size={19} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-cyan/80 uppercase">
                Cluster 0{index + 1}
              </p>
              <h3 className="font-display text-lg font-semibold text-snow">
                {category.title}
              </h3>
            </div>
          </div>
          <span
            className="mt-1 h-2 w-2 rounded-full bg-cyan/70 shadow-[0_0_10px_#22d3ee]"
            aria-hidden="true"
          />
        </div>

        {/* Subtle circuit trace line */}
        <div
          className="mb-4 h-px w-full bg-linear-to-r from-cyan/40 via-electric/20 to-transparent"
          aria-hidden="true"
        />

        <ul className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="group/pill relative inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-sm text-snow/90 transition duration-200 hover:-translate-y-0.5 hover:border-cyan/50 hover:bg-cyan/10 hover:text-snow"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-electric transition group-hover/pill:bg-cyan group-hover/pill:shadow-[0_0_8px_#22d3ee]"
                aria-hidden="true"
              />
              {skill}
            </li>
          ))}
        </ul>
      </TiltCard>
    </div>
  )
}
