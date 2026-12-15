import { Cpu, GraduationCap, Lightbulb, Target } from "lucide-react"
import { IdentityReticle } from "../components/IdentityReticle"
import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { TiltCard } from "../components/TiltCard"
import { profile } from "../data/profile"

const cards = [
  {
    icon: Lightbulb,
    code: "01 // FOCUS",
    title: "Focus",
    body: profile.about.interests,
  },
  {
    icon: Target,
    code: "02 // METHOD",
    title: "Approach",
    body: profile.about.approach,
  },
  {
    icon: GraduationCap,
    code: "03 // ACADEMIC",
    title: "Education",
    body: `${profile.education.degree} at ${profile.education.university} (${profile.education.year}). ${profile.education.details}`,
  },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-22 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Digital Identity"
          title="Building intelligence with purpose"
        />

        {/* Floating Holographic Identity Dossier */}
        <TiltCard
          as="div"
          maxTilt={4}
          className="mb-8 rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          <div className="hud-grid pointer-events-none absolute inset-0 opacity-35" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col items-center">
              <IdentityReticle />
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/8 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-cyan uppercase">
                <Cpu size={13} aria-hidden="true" />
                {profile.role}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.18em] text-cyan/90 uppercase">
                <span>Subject // {profile.name}</span>
                <span className="text-white/20">•</span>
                <span className="text-mist">{profile.location}</span>
              </div>

              <p className="mt-4 text-lg leading-relaxed text-snow/95 sm:text-xl">
                {profile.about.intro}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5 font-mono text-xs text-mist">
                <span className="rounded-lg border border-white/10 bg-white/4 px-3 py-1.5">
                  Core Mission:{" "}
                  <span className="text-cyan">{profile.tagline}</span>
                </span>
              </div>
            </div>
          </div>
        </TiltCard>

        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <TiltCard key={card.title} className="rounded-2xl p-6" maxTilt={6}>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/25 bg-electric/12 text-cyan shadow-[0_0_20px_rgba(34,211,238,0.16)]">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-mist/70 uppercase">
                    {card.code}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-lg font-semibold text-snow">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {card.body}
                </p>
              </TiltCard>
            )
          })}
        </div>
      </MotionSection>
    </section>
  )
}
