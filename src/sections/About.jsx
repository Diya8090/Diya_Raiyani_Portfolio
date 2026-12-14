import { GraduationCap, Lightbulb, Target } from "lucide-react"
import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { profile } from "../data/profile"

const cards = [
  {
    icon: Lightbulb,
    title: "Focus",
    body: profile.about.interests,
  },
  {
    icon: Target,
    title: "Approach",
    body: profile.about.approach,
  },
  {
    icon: GraduationCap,
    title: "Education",
    body: `${profile.education.degree} at ${profile.education.university} (${profile.education.year}). ${profile.education.details}`,
  },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="About"
          title="Building intelligence with purpose"
          description={profile.about.intro}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <article key={card.title} className="glass rounded-2xl p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric/10 text-cyan">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display mt-4 text-lg font-semibold text-snow">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{card.body}</p>
              </article>
            )
          })}
        </div>
      </MotionSection>
    </section>
  )
}
