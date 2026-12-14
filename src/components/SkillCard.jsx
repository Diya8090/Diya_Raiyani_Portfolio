import {
  Brain,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react"

const icons = {
  languages: Code2,
  "ai-ml": Brain,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
}

export function SkillCard({ category }) {
  const Icon = icons[category.id] ?? Code2

  return (
    <article className="glass h-full rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-electric/30 bg-electric/10 text-cyan">
          <Icon size={18} aria-hidden="true" />
        </span>
        <h3 className="font-display text-lg font-semibold text-snow">
          {category.title}
        </h3>
      </div>
      <ul className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-mist"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  )
}
