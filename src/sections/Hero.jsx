import { lazy, Suspense } from "react"
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { MagneticButton } from "../components/MagneticButton"
import { NeuralNetworkVisual } from "../components/NeuralNetworkVisual"
import { SocialLinks } from "../components/SocialLinks"
import { WebGLErrorBoundary } from "../components/WebGLErrorBoundary"
import { personal } from "../data/personal"
import { useExperienceCapabilities } from "../hooks/useExperienceCapabilities"

const NeuralCore3D = lazy(() => import("../components/NeuralCore3D"))

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { hasWebGL, isMobile, prefersReducedMotion } = useExperienceCapabilities()
  const use3D = hasWebGL && !prefersReducedMotion

  const [firstSentence, secondSentence] = personal.headline.split(". ")

  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-[calc(100svh-64px)] max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 lg:py-20"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan/25 bg-cyan/8 px-3.5 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
            {personal.role}
          </span>
        </div>

        <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight text-snow glow-text sm:text-5xl lg:text-[3.45rem] lg:leading-[1.1]">
          <span>{firstSentence}.</span>{" "}
          {secondSentence ? (
            <span className="text-gradient-ai">{secondSentence}</span>
          ) : null}
        </h1>

        <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">
          {personal.subtitle}
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/4 px-3.5 py-2 text-sm text-snow/85">
          <Sparkles size={15} className="text-electric" aria-hidden="true" />
          <span className="font-medium text-snow">{personal.name}</span>
          {personal.location ? (
            <>
              <span className="text-mist/60">·</span>
              <span className="text-mist">{personal.location}</span>
            </>
          ) : null}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <MagneticButton
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-electric to-cyan px-6 py-3 text-sm font-semibold text-ink shadow-[0_0_28px_rgba(59,158,255,0.35)] transition hover:shadow-[0_0_38px_rgba(34,211,238,0.5)]"
          >
            Explore Projects
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </MagneticButton>

          {personal.resumePath ? (
            <MagneticButton
              href={personal.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-6 py-3 text-sm font-medium text-snow backdrop-blur-md transition hover:border-cyan/50 hover:bg-cyan/10"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </MagneticButton>
          ) : (
            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-6 py-3 text-sm font-medium text-snow backdrop-blur-md transition hover:border-cyan/50 hover:bg-cyan/10"
            >
              <Mail size={16} aria-hidden="true" />
              Get in Touch
            </MagneticButton>
          )}
        </div>

        <SocialLinks className="mt-8" />
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="holo-panel relative overflow-hidden rounded-[2rem] p-3 sm:p-4"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,158,255,0.2),rgba(139,124,255,0.08)_45%,transparent_72%)]"
        />

        <div className="pointer-events-none relative z-10 flex items-center justify-between px-3 pt-2">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#22d3ee]" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-cyan uppercase">
              Neural Core // 3D
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-mist/70 uppercase">
            {use3D ? "Interactive" : "Vector"}
          </span>
        </div>

        <div className="relative z-10">
          {use3D ? (
            <WebGLErrorBoundary fallback={<NeuralNetworkVisual />}>
              <Suspense fallback={<NeuralNetworkVisual />}>
                <NeuralCore3D isMobile={isMobile} />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <NeuralNetworkVisual />
          )}
        </div>

        <div className="pointer-events-none relative z-10 flex items-center justify-between border-t border-white/8 px-3 pt-2.5 pb-1 font-mono text-[10px] tracking-[0.16em] text-mist/70 uppercase">
          <span>Synaptic Topology</span>
          <span className="text-cyan/80">Move cursor to interact</span>
        </div>
      </motion.div>
    </section>
  )
}
