import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { TimelineItem } from "../components/TimelineItem"
import { education, experience } from "../data/experience"

export function Experience() {
  const items = [...experience, ...education]

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Path"
          title="Experience & education"
          description="A concise timeline of academic and professional work."
        />
        <ol className="mx-auto max-w-3xl">
          {items.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              isLast={index === items.length - 1}
            />
          ))}
        </ol>
      </MotionSection>
    </section>
  )
}
