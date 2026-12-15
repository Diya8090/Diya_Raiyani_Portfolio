import { motion, useReducedMotion } from "framer-motion"

export function IdentityReticle() {
  const reduceMotion = useReducedMotion()

  return (
    <div
      className="relative mx-auto flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52"
      aria-hidden="true"
    >
      <div className="absolute inset-4 rounded-full bg-electric/15 blur-2xl" />

      {/* Outer rotating calibration ring */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="rgba(34, 211, 238, 0.28)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle cx="100" cy="8" r="3" fill="#22d3ee" />
        <circle cx="100" cy="192" r="2.5" fill="#8b7cff" />
      </motion.svg>

      {/* Counter-rotating mid orbital ring */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="rgba(59, 158, 255, 0.36)"
          strokeWidth="1.2"
          strokeDasharray="36 18 10 18"
        />
      </motion.svg>

      {/* Inner geometric wireframe crystal */}
      <motion.svg
        viewBox="0 0 120 120"
        className="relative h-24 w-24 sm:h-28 sm:w-28"
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.05, 1], rotate: [0, 8, 0, -8, 0] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="id-core-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="55%" stopColor="#3b9eff" />
            <stop offset="100%" stopColor="#8b7cff" />
          </linearGradient>
        </defs>
        <polygon
          points="60,10 104,35 104,85 60,110 16,85 16,35"
          fill="rgba(59, 158, 255, 0.08)"
          stroke="url(#id-core-grad)"
          strokeWidth="1.5"
        />
        <polygon
          points="60,24 91,42 91,78 60,96 29,78 29,42"
          fill="none"
          stroke="rgba(34, 211, 238, 0.4)"
          strokeWidth="1"
        />
        <line x1="60" y1="10" x2="60" y2="110" stroke="rgba(59,158,255,0.25)" />
        <line x1="16" y1="35" x2="104" y2="85" stroke="rgba(139,124,255,0.25)" />
        <line x1="104" y1="35" x2="16" y2="85" stroke="rgba(34,211,238,0.25)" />
        <circle cx="60" cy="60" r="10" fill="url(#id-core-grad)" opacity="0.9" />
      </motion.svg>
    </div>
  )
}
