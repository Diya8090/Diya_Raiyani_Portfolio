import { lazy, Suspense, useEffect } from "react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { useExperienceCapabilities } from "../hooks/useExperienceCapabilities"
import { WebGLErrorBoundary } from "./WebGLErrorBoundary"

const AmbientUniverseCanvas = lazy(() => import("./AmbientUniverseCanvas"))

export function BackgroundEffects() {
  const reduceMotion = useReducedMotion()
  const { hasWebGL, isCoarsePointer, isMobile, prefersReducedMotion } =
    useExperienceCapabilities()

  const { scrollYProgress } = useScroll()
  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const orbThreeX = useTransform(scrollYProgress, [0, 1], [-40, 80])

  const mouseX = useMotionValue(-1000)
  const mouseY = useMotionValue(-1000)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 })
  const mouseGlow = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(59, 158, 255, 0.085), rgba(34, 211, 238, 0.03) 40%, transparent 72%)`

  const showMouseLight = !isCoarsePointer && !prefersReducedMotion && !reduceMotion
  const showWebGLUniverse = hasWebGL && !prefersReducedMotion && !reduceMotion

  useEffect(() => {
    if (!showMouseLight) return undefined
    const handleMove = (event) => {
      mouseX.set(event.clientX)
      mouseY.set(event.clientY)
    }
    window.addEventListener("pointermove", handleMove, { passive: true })
    return () => window.removeEventListener("pointermove", handleMove)
  }, [mouseX, mouseY, showMouseLight])

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base midnight cosmic gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,_rgba(59,158,255,0.16),_transparent_42%),radial-gradient(circle_at_84%_18%,_rgba(139,124,255,0.14),_transparent_38%),radial-gradient(circle_at_50%_88%,_rgba(34,211,238,0.08),_transparent_45%),linear-gradient(180deg,_#04060d_0%,_#070d1d_52%,_#04060e_100%)]" />

      {/* 3D Starfield & Geometric Universe */}
      {showWebGLUniverse ? (
        <div className="absolute inset-0 opacity-90">
          <WebGLErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <AmbientUniverseCanvas isMobile={isMobile} />
            </Suspense>
          </WebGLErrorBoundary>
        </div>
      ) : null}

      {/* Holographic coordinate grid */}
      <div className="grid-fade absolute inset-0 opacity-65" />

      {/* Mouse-following ambient spotlight (desktop only) */}
      {showMouseLight ? (
        <motion.div
          className="absolute inset-0"
          style={{ background: mouseGlow }}
        />
      ) : null}

      {/* Depth-based atmospheric nebula orbs */}
      {reduceMotion || prefersReducedMotion ? (
        <>
          <div className="absolute top-24 left-[12%] h-64 w-64 rounded-full bg-electric/10 blur-3xl" />
          <div className="absolute right-[8%] bottom-24 h-72 w-72 rounded-full bg-violet/10 blur-3xl" />
        </>
      ) : (
        <>
          <motion.div
            style={{ y: orbOneY }}
            className="absolute top-12 left-[6%] h-80 w-80 rounded-full bg-electric/12 blur-3xl"
            animate={{ opacity: [0.42, 0.72, 0.42], scale: [1, 1.06, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            style={{ y: orbTwoY }}
            className="absolute top-36 right-[5%] h-96 w-96 rounded-full bg-violet/12 blur-3xl"
            animate={{ opacity: [0.32, 0.58, 0.32], scale: [1, 0.94, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            style={{ x: orbThreeX }}
            className="absolute bottom-8 left-1/3 h-64 w-64 rounded-full bg-cyan/10 blur-3xl"
            animate={{ opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
    </div>
  )
}
