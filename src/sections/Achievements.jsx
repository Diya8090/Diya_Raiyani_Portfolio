import { Award, BookOpen, Flag } from "lucide-react"
import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { TiltCard } from "../components/TiltCard"
import { achievements } from "../data/achievements"

const kindIcons = {
  Certification: Award,
  Workshop: BookOpen,
  Participation: Flag,
}

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-22 sm:px-6">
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
              <TiltCard
                key={item.id}
                className="rounded-2xl p-6"
                maxTilt={6}
                glowColor="rgba(139, 124, 255, 0.18)"
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-cyan uppercase">
                    {item.kind}
                  </p>
                  <span className="font-mono text-xs text-mist/75">
                    {item.year}
                  </span>
                </div>
                <div className="mt-4 flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet/30 bg-violet/15 text-violet shadow-[0_0_20px_rgba(139,124,255,0.2)]">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-snow">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-electric">{item.issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed text-mist">
                      {item.note}
                    </p>
                  </div>
                </div>
              </TiltCard>
            )
          })}
        </div>
      </MotionSection>
    </section>
  )
}
