import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { SkillCard } from "../components/SkillCard"
import { skillCategories } from "../data/skills"

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Skills"
          title="Technical toolkit"
          description="Technologies used across projects and coursework. This is a working stack, not a claim of mastery."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>
      </MotionSection>
    </section>
  )
}
