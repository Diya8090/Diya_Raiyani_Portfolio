export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      {eyebrow ? (
        <div className="mb-3 inline-flex items-center gap-3">
          <span
            className="h-px w-8 bg-linear-to-r from-transparent to-cyan/70"
            aria-hidden="true"
          />
          <p className="font-mono text-xs tracking-[0.24em] text-cyan uppercase">
            {eyebrow}
          </p>
          <span
            className="h-px w-8 bg-linear-to-l from-transparent to-cyan/70"
            aria-hidden="true"
          />
        </div>
      ) : null}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-snow glow-text sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-mist">{description}</p>
      ) : null}
    </div>
  )
}
