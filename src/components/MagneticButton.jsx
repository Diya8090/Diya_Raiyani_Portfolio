import { useRef } from "react"
import { motion, useSpring } from "framer-motion"
import { useExperienceCapabilities } from "../hooks/useExperienceCapabilities"

export function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  as = "a",
  ...props
}) {
  const { isCoarsePointer, prefersReducedMotion } = useExperienceCapabilities()
  const disabled = isCoarsePointer || prefersReducedMotion
  const ref = useRef(null)

  const x = useSpring(0, { stiffness: 300, damping: 20 })
  const y = useSpring(0, { stiffness: 300, damping: 20 })

  const handleMouseMove = (event) => {
    if (disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)
    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const MotionTag = motion[as] ?? motion.a

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={disabled ? undefined : { x, y }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
