import { useState } from "react"
import { Mail, Send } from "lucide-react"
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons"
import { MotionSection } from "../components/MotionSection"
import { SectionHeading } from "../components/SectionHeading"
import { profile } from "../data/profile"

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
      "Form looks good. Email delivery is not connected yet — please reach out directly using the contact details on this page.",
    )
  }

  const fieldClass =
    "w-full rounded-xl border border-white/12 bg-white/4 px-4 py-3 text-sm text-snow placeholder:text-mist/60 focus:border-electric/60"

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <MotionSection>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something intelligent"
          description="Use the form for a first draft. Until an email service is connected, messages stay on this page."
        />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-xl font-semibold text-snow">
              Direct channels
            </h3>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-sm text-mist hover:text-snow"
                >
                  <Mail size={18} className="text-cyan" aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-mist hover:text-snow"
                >
                  <GitHubIcon size={18} className="text-cyan" />
                  GitHub profile
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-mist hover:text-snow"
                >
                  <LinkedInIcon size={18} className="text-cyan" />
                  LinkedIn profile
                </a>
              </li>
            </ul>
          </div>

          <form className="glass rounded-2xl p-6" onSubmit={onSubmit} noValidate>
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
                  <span className="mt-1 block text-xs text-red-300">{errors.name}</span>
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
                  <span className="mt-1 block text-xs text-red-300">{errors.email}</span>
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
                <span className="mt-1 block text-xs text-red-300">{errors.subject}</span>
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
                <span className="mt-1 block text-xs text-red-300">{errors.message}</span>
              ) : null}
            </label>
            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-ink hover:bg-cyan"
            >
              <Send size={16} aria-hidden="true" />
              Send message
            </button>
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
