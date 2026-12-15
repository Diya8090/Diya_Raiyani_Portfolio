import { useRef, useState } from "react"
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion"
import { useExperienceCapabilities } from "../hooks/useExperienceCapabilities"

export function TiltCard({
  children,
  className = "",
  maxTilt = 6,
  glowColor = "rgba(34, 211, 238, 0.16)",
  as = "article",
}) {
  const { isCoarsePointer, prefersReducedMotion } = useExperienceCapabilities()
  const disabled = isCoarsePointer || prefersReducedMotion
  const cardRef = useRef(null)
  const [active, setActive] = useState(false)

  const rotateX = useSpring(0, { stiffness: 240, damping: 24 })
  const rotateY = useSpring(0, { stiffness: 240, damping: 24 })
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(50)

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotX}% ${spotY}%, ${glowColor}, transparent 68%)`

  const handleMouseMove = (event) => {
    if (disabled || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    spotX.set(px * 100)
    spotY.set(py * 100)
    rotateX.set((0.5 - py) * maxTilt * 2)
    rotateY.set((px - 0.5) * maxTilt * 2)
  }

  const handleMouseEnter = () => {
    if (!disabled) setActive(true)
  }

  const handleMouseLeave = () => {
    setActive(false)
    rotateX.set(0)
    rotateY.set(0)
  }

  const MotionTag = motion[as] ?? motion.article

  return (
    <MotionTag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        disabled
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
      }
      className={`holo-panel relative overflow-hidden transition-shadow duration-300 ${
        active ? "shadow-[0_26px_70px_rgba(2,6,18,0.65),0_0_40px_rgba(59,158,255,0.14)]" : ""
      } ${className}`}
    >
      {!disabled ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: spotlight,
            opacity: active ? 1 : 0,
          }}
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  )
}
