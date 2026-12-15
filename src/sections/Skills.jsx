import { useState } from "react"
import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { SkillCard } from "../components/SkillCard"
import { skillCategories } from "../data/skills"

export function Skills() {
  const [selectedCluster, setSelectedCluster] = useState("all")
  const [hoveredId, setHoveredId] = useState(null)

  const visibleCategories =
    selectedCluster === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCluster)

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-22 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Technology Ecosystem"
          title="Technical toolkit"
          description="Technologies used across projects and coursework. Select a cluster or hover any node to inspect its stack."
        />

        {/* Interactive Cluster Filter Bar */}
        <div
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter technology clusters"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCluster === "all"}
            onClick={() => setSelectedCluster("all")}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-wide transition ${
              selectedCluster === "all"
                ? "border-cyan/55 bg-cyan/15 text-snow shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                : "border-white/10 bg-white/4 text-mist hover:border-white/25 hover:text-snow"
            }`}
          >
            All Clusters ({skillCategories.length})
          </button>
          {skillCategories.map((category) => {
            const active = selectedCluster === category.id
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCluster(category.id)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-wide transition ${
                  active
                    ? "border-cyan/55 bg-cyan/15 text-snow shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                    : "border-white/10 bg-white/4 text-mist hover:border-white/25 hover:text-snow"
                }`}
              >
                {category.title}
              </button>
            )
          })}
        </div>

        {/* Ecosystem Grid with Subtle Interconnecting Neural Trace */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-25 lg:block"
          >
            <defs>
              <linearGradient id="eco-line" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#3b9eff" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#8b7cff" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M160 110 C 330 110, 330 290, 500 200 C 670 110, 670 290, 840 110"
              fill="none"
              stroke="url(#eco-line)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <path
              d="M160 290 C 340 290, 420 120, 500 200 C 580 280, 660 290, 840 290"
              fill="none"
              stroke="url(#eco-line)"
              strokeWidth="1.5"
            />
          </svg>

          <div
            className={`relative z-10 grid gap-5 ${
              visibleCategories.length === 1
                ? "mx-auto max-w-xl grid-cols-1"
                : "md:grid-cols-2 xl:grid-cols-3"
            }`}
          >
            {visibleCategories.map((category) => {
              const originalIndex = skillCategories.findIndex(
                (c) => c.id === category.id,
              )
              return (
                <SkillCard
                  key={category.id}
                  category={category}
                  index={originalIndex}
                  isHighlighted={hoveredId === category.id}
                  isDimmed={hoveredId !== null && hoveredId !== category.id}
                  onHoverStart={() => setHoveredId(category.id)}
                  onHoverEnd={() => setHoveredId(null)}
                />
              )
            })}
          </div>
        </div>
      </MotionSection>
    </section>
  )
}
