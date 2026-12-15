import { useEffect, useState } from "react"

function detectWebGL() {
  if (typeof window === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    )
  } catch {
    return false
  }
}

export function useExperienceCapabilities() {
  const [capabilities, setCapabilities] = useState(() => ({
    hasWebGL: true,
    isCoarsePointer: false,
    isMobile: false,
    prefersReducedMotion: false,
  }))

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const pointerQuery = window.matchMedia("(pointer: coarse)")
    const mobileQuery = window.matchMedia("(max-width: 767px)")
    const webgl = detectWebGL()

    const sync = () => {
      setCapabilities({
        hasWebGL: webgl,
        isCoarsePointer: pointerQuery.matches,
        isMobile: mobileQuery.matches,
        prefersReducedMotion: motionQuery.matches,
      })
    }

    sync()
    motionQuery.addEventListener("change", sync)
    pointerQuery.addEventListener("change", sync)
    mobileQuery.addEventListener("change", sync)

    return () => {
      motionQuery.removeEventListener("change", sync)
      pointerQuery.removeEventListener("change", sync)
      mobileQuery.removeEventListener("change", sync)
    }
  }, [])

  return capabilities
}
