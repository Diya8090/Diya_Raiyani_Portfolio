import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useExperienceCapabilities } from "../hooks/useExperienceCapabilities"

export function CustomCursor() {
  const { isCoarsePointer, prefersReducedMotion } = useExperienceCapabilities()
  const enabled = !isCoarsePointer && !prefersReducedMotion

  const [visible, setVisible] = useState(false)
  const [hoverInteractive, setHoverInteractive] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const haloX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 })
  const haloY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return undefined

    const onMove = (event) => {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
      if (!visible) setVisible(true)

      const target = event.target
      if (target instanceof Element) {
        setHoverInteractive(
          Boolean(
            target.closest(
              'a, button, input, textarea, [role="button"], [data-interactive="true"]',
            ),
          ),
        )
      }
    }

    const onLeave = () => setVisible(false)

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("mouseleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("mouseleave", onLeave)
    }
  }, [cursorX, cursorY, enabled, visible])

  if (!enabled || !visible) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        style={{ x: haloX, y: haloY }}
        animate={{
          scale: hoverInteractive ? 1.55 : 1,
          borderColor: hoverInteractive
            ? "rgba(34, 211, 238, 0.7)"
            : "rgba(59, 158, 255, 0.38)",
          backgroundColor: hoverInteractive
            ? "rgba(34, 211, 238, 0.08)"
            : "rgba(59, 158, 255, 0.02)",
        }}
        transition={{ duration: 0.18 }}
        className="-mt-4 -ml-4 h-8 w-8 rounded-full border shadow-[0_0_18px_rgba(34,211,238,0.22)]"
      />
    </div>
  )
}
