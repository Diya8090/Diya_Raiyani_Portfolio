import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { TimelineItem } from "../components/TimelineItem"
import { education, experience } from "../data/experience"

export function Experience() {
  const items = [...experience, ...education]
  const timelineRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.1, 1])

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-22 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Trajectory"
          title="Experience & education"
          description="A concise timeline of academic and professional work."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-3xl">
          {/* Base dim spine */}
          <span
            className="absolute top-6 bottom-6 left-0 w-px bg-white/10 sm:left-[7px]"
            aria-hidden="true"
          />

          {/* Scroll-illuminated energy conduit */}
          <motion.span
            style={reduceMotion ? undefined : { scaleY: lineScaleY }}
            className="absolute top-6 bottom-6 left-0 w-[2px] origin-top bg-linear-to-b from-cyan via-electric to-violet shadow-[0_0_16px_rgba(34,211,238,0.55)] sm:left-[6.5px]"
            aria-hidden="true"
          />

          <ol className="relative">
            {items.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </ol>
        </div>
      </MotionSection>
    </section>
  )
}
