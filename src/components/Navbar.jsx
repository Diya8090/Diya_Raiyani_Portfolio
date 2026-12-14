import { useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { navLinks } from "../data/nav"
import { profile } from "../data/profile"

export function Navbar({ activeId }) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#05070f]/75 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
        aria-label="Primary"
      >
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-wide text-snow"
        >
          <span className="text-cyan">{profile.shortName}</span>
          <span className="ml-2 hidden sm:inline text-snow/90">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = activeId === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative rounded-full px-3 py-2 text-sm transition ${
                    active ? "text-snow" : "text-mist hover:text-snow"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "nav-pill"}
                      className="absolute inset-0 -z-10 rounded-full bg-white/8"
                    />
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-snow lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/8 lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={close}
                    className={`block rounded-lg px-3 py-2 text-sm ${
                      activeId === link.id
                        ? "bg-white/8 text-snow"
                        : "text-mist"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
