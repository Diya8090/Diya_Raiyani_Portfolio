import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useExperienceCapabilities } from "../hooks/useExperienceCapabilities"

const BOOT_STORAGE_KEY = "ai_lab_boot_seen"

export function BootSequence() {
  const { prefersReducedMotion } = useExperienceCapabilities()
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false
    try {
      return !sessionStorage.getItem(BOOT_STORAGE_KEY)
    } catch {
      return false
    }
  })

  const visible = show && !prefersReducedMotion

  useEffect(() => {
    if (!visible) return undefined

    try {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "1")
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const timer = window.setTimeout(() => setShow(false), 950)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#04060d]/95 px-6 backdrop-blur-2xl"
          aria-hidden="true"
        >
          <div className="relative flex h-24 w-24 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-cyan/35 border-t-cyan"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-3 rounded-full border border-violet/40 border-b-electric"
            />
            <motion.div
              animate={{ scale: [0.85, 1.12, 0.85], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              className="h-5 w-5 rounded-full bg-linear-to-tr from-electric to-cyan shadow-[0_0_24px_rgba(34,211,238,0.9)]"
            />
          </div>

          <p className="mt-6 font-mono text-xs tracking-[0.26em] text-cyan uppercase">
            Initializing AI Lab
          </p>

          <div className="mt-3 h-1 w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-linear-to-r from-electric via-cyan to-violet"
            />
          </div>

          <button
            type="button"
            onClick={() => setShow(false)}
            className="mt-6 font-mono text-[11px] tracking-[0.2em] text-mist/70 uppercase transition hover:text-snow"
          >
            Enter Lab
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
