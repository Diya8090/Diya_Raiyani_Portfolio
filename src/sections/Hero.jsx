import { ArrowRight, Download } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { NeuralNetworkVisual } from "../components/NeuralNetworkVisual"
import { SocialLinks } from "../components/SocialLinks"
import { profile } from "../data/profile"

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="mx-auto grid min-h-[calc(100svh-64px)] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-xs tracking-[0.24em] text-cyan uppercase">
          {profile.role}
        </p>
        <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-snow glow-text sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
          {profile.headline}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">
          {profile.subtitle}
        </p>
        <p className="mt-4 text-sm text-snow/80">
          {profile.name} · {profile.location}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-cyan"
          >
            Explore Projects
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a
            href={profile.resumePath}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-snow transition hover:border-electric/50 hover:bg-white/5"
          >
            <Download size={16} aria-hidden="true" />
            Download Resume
          </a>
        </div>

        <SocialLinks className="mt-8" />
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="glass relative overflow-hidden rounded-[2rem] p-4"
      >
        <p className="absolute top-5 left-5 font-mono text-[11px] tracking-[0.2em] text-cyan uppercase">
          Neural graph
        </p>
        <NeuralNetworkVisual />
      </motion.div>
    </section>
  )
}
