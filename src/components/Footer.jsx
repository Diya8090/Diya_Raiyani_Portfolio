import { ArrowUp } from "lucide-react"
import { navLinks } from "../data/nav"
import { personal } from "../data/personal"
import { SocialLinks } from "./SocialLinks"

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-snow">{personal.name}</p>
          <p className="mt-2 max-w-sm text-sm text-mist">{personal.tagline}</p>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="text-mist hover:text-snow">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <SocialLinks />
          <a
            href="#home"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-snow hover:border-electric/50 hover:bg-electric/10"
            aria-label="Back to top"
          >
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <p className="border-t border-white/8 px-4 py-4 text-center text-xs text-mist/80">
        © {CURRENT_YEAR} {personal.name}. Built for showcasing AI/ML work.
      </p>
    </footer>
  )
}
