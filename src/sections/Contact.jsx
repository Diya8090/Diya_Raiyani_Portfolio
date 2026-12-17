import { useState } from "react"
import { Mail, Radio, Send } from "lucide-react"
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons"
import { MagneticButton } from "../components/MagneticButton"
import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { TiltCard } from "../components/TiltCard"
import { personal } from "../data/personal"

const initialForm = { name: "", email: "", subject: "", message: "" }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = "Please enter your name."
  if (!values.email.trim()) errors.email = "Please enter your email."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address."
  }
  if (!values.subject.trim()) errors.subject = "Please add a subject."
  if (!values.message.trim()) errors.message = "Please write a message."
  else if (values.message.trim().length < 12) {
    errors.message = "Message should be at least 12 characters."
  }
  return errors
}

export function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("")

  const hasChannels = Boolean(
    personal.email || personal.github || personal.linkedin,
  )

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus("")
      return
    }
    setStatus(
      "Message validated locally. Direct email delivery is not connected yet on this static site.",
    )
  }

  const fieldClass =
    "w-full rounded-xl border border-white/12 bg-white/4 px-4 py-3 text-sm text-snow placeholder:text-mist/60 transition focus:border-cyan/60 focus:bg-white/6 focus:shadow-[0_0_20px_rgba(34,211,238,0.14)] focus:outline-none"

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-22 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Transmission Console"
          title="Let’s build something intelligent"
          description="Reach out to collaborate on AI/ML applications, research ideas, or full-stack software development."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <TiltCard as="div" maxTilt={5} className="rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-snow">
                Connect with {personal.name}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-cyan uppercase">
                <Radio size={12} aria-hidden="true" />
                Open
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-mist">
              {personal.professionalIntro}
            </p>

            {hasChannels ? (
              <ul className="mt-6 space-y-3.5">
                {personal.email ? (
                  <li>
                    <a
                      href={`mailto:${personal.email}`}
                      className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/4 p-3.5 text-sm text-mist transition hover:border-cyan/45 hover:bg-cyan/8 hover:text-snow"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan/25 bg-cyan/10 text-cyan transition group-hover:shadow-[0_0_16px_rgba(34,211,238,0.3)]">
                        <Mail size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-cyan/80 uppercase">
                          Email
                        </p>
                        <p className="text-snow/90">{personal.email}</p>
                      </div>
                    </a>
                  </li>
                ) : null}

                {personal.github ? (
                  <li>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/4 p-3.5 text-sm text-mist transition hover:border-cyan/45 hover:bg-cyan/8 hover:text-snow"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-electric/25 bg-electric/10 text-electric transition group-hover:text-cyan group-hover:shadow-[0_0_16px_rgba(59,158,255,0.3)]">
                        <GitHubIcon size={18} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-electric/90 uppercase">
                          Code Repository
                        </p>
                        <p className="text-snow/90">GitHub profile</p>
                      </div>
                    </a>
                  </li>
                ) : null}

                {personal.linkedin ? (
                  <li>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/4 p-3.5 text-sm text-mist transition hover:border-cyan/45 hover:bg-cyan/8 hover:text-snow"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet/30 bg-violet/12 text-violet transition group-hover:text-cyan group-hover:shadow-[0_0_16px_rgba(139,124,255,0.3)]">
                        <LinkedInIcon size={18} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-violet/90 uppercase">
                          Professional Network
                        </p>
                        <p className="text-snow/90">LinkedIn profile</p>
                      </div>
                    </a>
                  </li>
                ) : null}
              </ul>
            ) : (
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/4 p-4 text-sm text-mist">
                <p className="font-mono text-[10px] tracking-[0.18em] text-cyan uppercase">
                  Direct Channels
                </p>
                <p className="mt-2 leading-relaxed">
                  Email, GitHub, and LinkedIn links will appear here once added
                  to your profile configuration.
                </p>
              </div>
            )}
          </TiltCard>

          <form
            className="holo-panel rounded-3xl p-6 sm:p-7"
            onSubmit={onSubmit}
            noValidate
          >
            <div className="mb-5 flex items-center justify-between border-b border-white/8 pb-4">
              <span className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">
                Message Interface
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-mist/70 uppercase">
                Inquiry Form
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-2 block text-snow">Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  className={fieldClass}
                  autoComplete="name"
                />
                {errors.name ? (
                  <span className="mt-1 block text-xs text-red-300">
                    {errors.name}
                  </span>
                ) : null}
              </label>
              <label className="block text-sm">
                <span className="mb-2 block text-snow">Email</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  className={fieldClass}
                  autoComplete="email"
                />
                {errors.email ? (
                  <span className="mt-1 block text-xs text-red-300">
                    {errors.email}
                  </span>
                ) : null}
              </label>
            </div>
            <label className="mt-4 block text-sm">
              <span className="mb-2 block text-snow">Subject</span>
              <input
                name="subject"
                value={form.subject}
                onChange={onChange}
                className={fieldClass}
              />
              {errors.subject ? (
                <span className="mt-1 block text-xs text-red-300">
                  {errors.subject}
                </span>
              ) : null}
            </label>
            <label className="mt-4 block text-sm">
              <span className="mb-2 block text-snow">Message</span>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange}
                className={`${fieldClass} resize-y`}
              />
              {errors.message ? (
                <span className="mt-1 block text-xs text-red-300">
                  {errors.message}
                </span>
              ) : null}
            </label>

            <MagneticButton
              as="button"
              type="submit"
              strength={0.18}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-electric to-cyan px-6 py-3 text-sm font-semibold text-ink shadow-[0_0_24px_rgba(59,158,255,0.3)] transition hover:shadow-[0_0_32px_rgba(34,211,238,0.45)]"
            >
              <Send size={16} aria-hidden="true" />
              Send message
            </MagneticButton>

            {status ? (
              <p className="mt-4 text-sm text-cyan" role="status">
                {status}
              </p>
            ) : null}
          </form>
        </div>
      </MotionSection>
    </section>
  )
}
