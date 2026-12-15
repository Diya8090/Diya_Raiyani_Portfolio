const visuals = {
  crop: (
    <svg viewBox="0 0 360 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="leaf-holo" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="55%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#3b9eff" />
        </linearGradient>
        <radialGradient id="leaf-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Vision Detection Bounding Reticle */}
      <rect
        x="48"
        y="30"
        width="164"
        height="136"
        rx="12"
        fill="rgba(5,10,24,0.45)"
        stroke="rgba(34,211,238,0.4)"
        strokeDasharray="6 4"
      />
      <path
        d="M48 48 V30 H66 M194 30 H212 V48 M48 148 V166 H66 M194 166 H212 V148"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2.2"
      />
      {/* Leaf Neural Contour */}
      <circle cx="130" cy="98" r="56" fill="url(#leaf-glow)" />
      <path
        d="M84 134 C96 72, 146 50, 182 64 C174 114, 134 144, 84 134 Z"
        fill="rgba(52,211,153,0.16)"
        stroke="url(#leaf-holo)"
        strokeWidth="2.4"
      />
      <path
        d="M84 134 C118 106, 148 84, 182 64"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="1.6"
        strokeOpacity="0.85"
      />
      {/* Diagnostic Nodes */}
      <circle cx="122" cy="96" r="5" fill="#34d399" />
      <circle cx="148" cy="84" r="6" fill="#22d3ee" />
      <circle cx="148" cy="84" r="14" fill="none" stroke="#22d3ee" strokeOpacity="0.45" />
      {/* Telemetry Panel */}
      <rect
        x="232"
        y="46"
        width="96"
        height="104"
        rx="10"
        fill="rgba(8,14,30,0.8)"
        stroke="rgba(59,158,255,0.45)"
      />
      <rect x="246" y="64" width="68" height="8" rx="4" fill="#34d399" opacity="0.7" />
      <rect x="246" y="84" width="52" height="6" rx="3" fill="#22d3ee" opacity="0.55" />
      <rect x="246" y="100" width="60" height="6" rx="3" fill="#3b9eff" opacity="0.5" />
      <rect x="246" y="122" width="42" height="12" rx="4" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" strokeWidth="1" />
    </svg>
  ),
  data: (
    <svg viewBox="0 0 360 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="curve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b9eff" />
          <stop offset="50%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#8b7cff" />
        </linearGradient>
      </defs>
      {/* Coordinate Axes */}
      <line x1="36" y1="160" x2="324" y2="160" stroke="rgba(159,176,201,0.28)" />
      <line x1="36" y1="30" x2="36" y2="160" stroke="rgba(159,176,201,0.28)" />
      {/* Classification Bars */}
      <rect x="54" y="96" width="16" height="64" rx="4" fill="#3b9eff" opacity="0.28" />
      <rect x="82" y="74" width="16" height="86" rx="4" fill="#8b7cff" opacity="0.34" />
      <rect x="110" y="110" width="16" height="50" rx="4" fill="#22d3ee" opacity="0.3" />
      {/* Sigmoid / Classification Curve */}
      <path
        d="M44 148 C110 146, 148 122, 184 90 C220 58, 256 44, 316 42"
        fill="none"
        stroke="url(#curve-grad)"
        strokeWidth="3"
      />
      {/* Feature Nodes */}
      <circle cx="136" cy="126" r="5.5" fill="#3b9eff" />
      <circle cx="184" cy="90" r="7" fill="#22d3ee" />
      <circle cx="184" cy="90" r="15" fill="none" stroke="#22d3ee" strokeOpacity="0.45" />
      <circle cx="242" cy="54" r="6" fill="#8b7cff" />
      {/* FastAPI Endpoint Chip */}
      <rect
        x="224"
        y="108"
        width="92"
        height="36"
        rx="8"
        fill="rgba(8,14,30,0.82)"
        stroke="rgba(139,124,255,0.45)"
      />
      <circle cx="240" cy="126" r="4" fill="#22d3ee" />
      <rect x="252" y="122" width="48" height="7" rx="3.5" fill="#9fb0c9" opacity="0.65" />
    </svg>
  ),
  kanban: (
    <svg viewBox="0 0 360 200" className="h-full w-full" aria-hidden="true">
      <rect
        x="32"
        y="32"
        width="90"
        height="136"
        rx="12"
        fill="rgba(8,14,30,0.82)"
        stroke="rgba(59,158,255,0.48)"
      />
      <rect
        x="135"
        y="26"
        width="90"
        height="142"
        rx="12"
        fill="rgba(8,14,30,0.88)"
        stroke="rgba(139,124,255,0.55)"
      />
      <rect
        x="238"
        y="36"
        width="90"
        height="132"
        rx="12"
        fill="rgba(8,14,30,0.82)"
        stroke="rgba(34,211,238,0.48)"
      />
      <rect x="45" y="48" width="64" height="12" rx="4" fill="#3b9eff" opacity="0.55" />
      <rect x="45" y="72" width="64" height="28" rx="6" fill="rgba(59,158,255,0.16)" />
      <rect x="45" y="108" width="64" height="28" rx="6" fill="rgba(59,158,255,0.12)" />

      <rect x="148" y="42" width="64" height="12" rx="4" fill="#8b7cff" opacity="0.6" />
      <rect x="148" y="66" width="64" height="34" rx="6" fill="rgba(139,124,255,0.18)" />
      <rect x="148" y="108" width="64" height="34" rx="6" fill="rgba(139,124,255,0.12)" />

      <rect x="251" y="52" width="64" height="12" rx="4" fill="#22d3ee" opacity="0.55" />
      <rect x="251" y="76" width="64" height="30" rx="6" fill="rgba(34,211,238,0.18)" />
    </svg>
  ),
  network: (
    <svg viewBox="0 0 360 200" className="h-full w-full" aria-hidden="true">
      <circle
        cx="180"
        cy="100"
        r="58"
        fill="none"
        stroke="rgba(34,211,238,0.18)"
        strokeDasharray="5 5"
      />
      <line x1="180" y1="100" x2="82" y2="56" stroke="#3b9eff" strokeOpacity="0.6" strokeWidth="1.8" />
      <line x1="180" y1="100" x2="94" y2="148" stroke="#22d3ee" strokeOpacity="0.6" strokeWidth="1.8" />
      <line x1="180" y1="100" x2="274" y2="54" stroke="#3b9eff" strokeOpacity="0.6" strokeWidth="1.8" />
      <line x1="180" y1="100" x2="268" y2="146" stroke="#8b7cff" strokeOpacity="0.6" strokeWidth="1.8" />
      <circle cx="180" cy="100" r="18" fill="#8b7cff" opacity="0.88" />
      <circle cx="180" cy="100" r="28" fill="none" stroke="#8b7cff" strokeOpacity="0.4" />
      <circle cx="82" cy="56" r="11" fill="#3b9eff" />
      <circle cx="94" cy="148" r="11" fill="#22d3ee" />
      <circle cx="274" cy="54" r="11" fill="#3b9eff" />
      <circle cx="268" cy="146" r="11" fill="#22d3ee" />
    </svg>
  ),
}

export function ProjectVisual({ type }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="hud-grid absolute inset-0 opacity-45" aria-hidden="true" />
      <div className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        {visuals[type] ?? visuals.data}
      </div>
      <div
        aria-hidden="true"
        className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-transparent via-cyan/10 to-transparent"
      />
    </div>
  )
}
