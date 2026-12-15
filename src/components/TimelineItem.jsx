import { Briefcase, GraduationCap } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { TiltCard } from "./TiltCard"

export function TimelineItem({ item, index = 0 }) {
  const reduceMotion = useReducedMotion()
  const isEducation = item.type === "education"
  const Icon = isEducation ? GraduationCap : Briefcase

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-10 pb-10 last:pb-0 sm:pl-14"
    >
      {/* Glowing Holographic Timeline Node */}
      <span
        className="absolute top-6 left-0 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-cyan/70 bg-ink shadow-[0_0_20px_rgba(34,211,238,0.65)] sm:left-[7px]"
        aria-hidden="true"
      >
        <span className="h-2 w-2 rounded-full bg-cyan" />
      </span>

      <TiltCard className="rounded-2xl p-6 sm:p-7" maxTilt={4}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-cyan uppercase">
            <Icon size={13} aria-hidden="true" />
            {isEducation ? "Education" : "Experience"}
          </span>

          <p className="font-mono text-xs tracking-wide text-cyan/90">
            {item.period}
          </p>
        </div>

        <h3 className="font-display mt-4 text-xl font-semibold text-snow">
          {item.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-electric">
          {item.organization}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-mist">
          {item.description}
        </p>
      </TiltCard>
    </motion.li>
  )
}
