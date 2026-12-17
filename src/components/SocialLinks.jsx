import { Mail } from "lucide-react"
import { GitHubIcon, LinkedInIcon } from "./BrandIcons"
import { personal } from "../data/personal"

export function SocialLinks({ className = "" }) {
  const links = [
    personal.github
      ? { href: personal.github, label: "GitHub", icon: GitHubIcon }
      : null,
    personal.linkedin
      ? { href: personal.linkedin, label: "LinkedIn", icon: LinkedInIcon }
      : null,
    personal.email
      ? { href: `mailto:${personal.email}`, label: "Email", icon: Mail }
      : null,
  ].filter(Boolean)

  if (links.length === 0) return null

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
            aria-label={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-snow transition hover:border-electric/50 hover:bg-electric/10 hover:text-cyan"
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
