import { Award, BookOpen, Flag } from "lucide-react"
import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { achievements } from "../data/achievements"

const kindIcons = {
  Certification: Award,
  Workshop: BookOpen,
  Participation: Flag,
}

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Milestones"
          title="Achievements & certifications"
          description="Placeholder entries — replace these with verified certificates, workshops, and events."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {achievements.map((item) => {
            const Icon = kindIcons[item.kind] ?? Award
            return (
              <article key={item.id} className="glass rounded-2xl p-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-cyan uppercase">
                  {item.kind}
                </p>
                <div className="mt-4 flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet/15 text-violet">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-snow">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-electric">
                      {item.issuer} · {item.year}
                    </p>
                    <p className="mt-3 text-sm text-mist">{item.note}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </MotionSection>
    </section>
  )
}
