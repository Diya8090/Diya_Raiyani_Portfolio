import { motion, useReducedMotion } from "framer-motion"

export function BackgroundEffects() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,158,255,0.16),_transparent_42%),radial-gradient(circle_at_80%_20%,_rgba(139,124,255,0.14),_transparent_36%),linear-gradient(#05070f,_#070b16_55%,_#05070f)]" />
      <div className="grid-fade absolute inset-0 opacity-70" />

      {reduceMotion ? (
        <>
          <div className="absolute top-24 left-[12%] h-64 w-64 rounded-full bg-electric/10 blur-3xl" />
          <div className="absolute right-[8%] bottom-24 h-72 w-72 rounded-full bg-violet/10 blur-3xl" />
        </>
      ) : (
        <>
          <motion.div
            className="absolute top-16 left-[10%] h-72 w-72 rounded-full bg-electric/12 blur-3xl"
            animate={{ y: [0, 18, 0], opacity: [0.45, 0.7, 0.45] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[6%] top-40 h-80 w-80 rounded-full bg-violet/12 blur-3xl"
            animate={{ y: [0, -16, 0], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-10 left-1/3 h-56 w-56 rounded-full bg-cyan/10 blur-3xl"
            animate={{ x: [0, 20, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
    </div>
  )
}
