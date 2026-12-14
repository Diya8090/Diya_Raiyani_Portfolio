const visuals = {
  crop: (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="leaf" x1="0" x2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path
        d="M40 120 C90 20, 180 20, 260 110"
        fill="none"
        stroke="url(#leaf)"
        strokeWidth="3"
      />
      <circle cx="92" cy="68" r="18" fill="#34d399" opacity="0.35" />
      <circle cx="168" cy="52" r="28" fill="#22d3ee" opacity="0.2" />
      <rect x="210" y="86" width="54" height="36" rx="8" fill="#0b1220" stroke="#3b9eff" />
      <path d="M222 104 h30 M222 112 h18" stroke="#9fb0c9" strokeWidth="2" />
    </svg>
  ),
  data: (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <polyline
        points="24,120 72,96 110,108 148,64 190,78 230,40 292,52"
        fill="none"
        stroke="#3b9eff"
        strokeWidth="3"
      />
      <circle cx="148" cy="64" r="6" fill="#8b7cff" />
      <circle cx="230" cy="40" r="6" fill="#22d3ee" />
      <rect x="36" y="28" width="10" height="70" rx="2" fill="#3b9eff" opacity="0.35" />
      <rect x="54" y="48" width="10" height="50" rx="2" fill="#8b7cff" opacity="0.4" />
      <rect x="72" y="38" width="10" height="60" rx="2" fill="#22d3ee" opacity="0.35" />
    </svg>
  ),
  kanban: (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <rect x="28" y="28" width="78" height="104" rx="10" fill="#0b1220" stroke="#3b9eff" />
      <rect x="121" y="28" width="78" height="104" rx="10" fill="#0b1220" stroke="#8b7cff" />
      <rect x="214" y="28" width="78" height="104" rx="10" fill="#0b1220" stroke="#22d3ee" />
      <rect x="40" y="44" width="54" height="14" rx="4" fill="#3b9eff" opacity="0.5" />
      <rect x="133" y="44" width="54" height="14" rx="4" fill="#8b7cff" opacity="0.5" />
      <rect x="226" y="44" width="54" height="14" rx="4" fill="#22d3ee" opacity="0.5" />
    </svg>
  ),
  network: (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <circle cx="160" cy="80" r="16" fill="#8b7cff" />
      <circle cx="70" cy="48" r="10" fill="#3b9eff" />
      <circle cx="84" cy="118" r="10" fill="#22d3ee" />
      <circle cx="246" cy="46" r="10" fill="#3b9eff" />
      <circle cx="250" cy="116" r="10" fill="#22d3ee" />
      <line x1="160" y1="80" x2="70" y2="48" stroke="#3b9eff" />
      <line x1="160" y1="80" x2="84" y2="118" stroke="#22d3ee" />
      <line x1="160" y1="80" x2="246" y2="46" stroke="#3b9eff" />
      <line x1="160" y1="80" x2="250" y2="116" stroke="#8b7cff" />
    </svg>
  ),
}

export function ProjectVisual({ type }) {
  return visuals[type] ?? visuals.data
}
