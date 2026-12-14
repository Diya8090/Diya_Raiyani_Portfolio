export function TimelineItem({ item, isLast }) {
  return (
    <li className="relative grid gap-4 pl-10 sm:grid-cols-[180px_1fr] sm:gap-8 sm:pl-12">
      <span
        className="absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border-2 border-cyan bg-ink shadow-[0_0_16px_rgba(34,211,238,0.7)]"
        aria-hidden="true"
      />
      {!isLast ? (
        <span
          className="absolute top-6 left-[6px] h-[calc(100%+8px)] w-px bg-linear-to-b from-electric/70 to-white/8"
          aria-hidden="true"
        />
      ) : null}

      <p className="font-mono text-xs tracking-wide text-cyan sm:pt-1">
        {item.period}
      </p>
      <div className="pb-10">
        <h3 className="font-display text-xl font-semibold text-snow">
          {item.title}
        </h3>
        <p className="mt-1 text-sm text-electric">{item.organization}</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">{item.description}</p>
      </div>
    </li>
  )
}
