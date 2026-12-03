import { type FormEvent, useState } from 'react'
import { RiBookMarkedLine, RiCheckLine } from '@remixicon/react'
import { toast } from 'sonner'

import PixelBlast from '@/components/reactbits/PixelBlast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export function LandingContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanMessage = message.trim()

    if (!cleanName) {
      setError('Please enter your name.')
      return
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    if (!cleanMessage) {
      setError('Please enter a message.')
      return
    }

    setError(null)
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
    toast.success('Message received. Our team will follow up shortly.')
  }

  return (
    <section
      id="contact"
      aria-label="Contact Skill-Track"
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground shadow-sm lg:grid-cols-2">
        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0c2238] via-[#134e6f] to-[#1e6091] p-6 sm:min-h-[440px] sm:p-10 lg:min-h-[540px]">
          <svg
            viewBox="0 0 800 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            aria-hidden="true"
          >
            <path
              d="M0 360 L140 240 L290 330 L470 190 L630 295 L800 220 L800 600 L0 600 Z"
              fill="#0f3d4c"
            />
            <path
              d="M0 440 L190 320 L360 400 L560 285 L800 370 L800 600 L0 600 Z"
              fill="#14533c"
            />
            <path
              d="M0 510 L240 430 L450 490 L660 415 L800 475 L800 600 L0 600 Z"
              fill="#0b3b2e"
            />
          </svg>

          <div
            className="pointer-events-none absolute inset-0 opacity-85"
            aria-hidden="true"
          >
            <PixelBlast
              variant="square"
              pixelSize={3}
              color="#6ee7b7"
              accentColor="#dbeafe"
              patternScale={2.6}
              patternDensity={1.1}
              enableRipples={false}
              glow={0.35}
              twinkle={0.2}
              speed={0.35}
              drift={0.14}
              edgeFade={0.08}
              transparent
              lightMode={false}
            />
          </div>

          <figure className="relative z-10 w-full max-w-sm rounded-2xl border border-white/15 bg-neutral-950/88 p-6 text-white shadow-2xl backdrop-blur-md">
            <blockquote className="text-sm leading-relaxed font-medium text-neutral-100 sm:text-base">
              &ldquo;Skill-Track helped me map my exact skill gaps to a
              Full-Stack Engineer role and focus only on courses that moved the
              needle.&rdquo;
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 text-xs font-bold text-white">
                SD
              </span>
              <div className="min-w-0 text-left">
                <div className="text-sm font-semibold text-white">
                  Siddharth Deshmukh
                </div>
                <div className="text-xs text-neutral-400">
                  Learner · Career Track Cohort
                </div>
              </div>
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col justify-center bg-card px-6 py-10 sm:px-10 sm:py-12 lg:px-12">
          <div className="mx-auto w-full max-w-md space-y-6">
            <div className="space-y-2">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-foreground text-background">
                <RiBookMarkedLine className="size-4" />
              </span>
              <h2 className="pt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Contact us
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We&apos;re here to help with any questions. Email us at{' '}
                <a
                  href="mailto:support@skilltrack.local"
                  className="font-medium text-foreground underline underline-offset-4 hover:text-foreground/80"
                >
                  support@skilltrack.local
                </a>
                .
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="landing-contact-name">Name</Label>
                <Input
                  id="landing-contact-name"
                  type="text"
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (submitted) setSubmitted(false)
                  }}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="landing-contact-email">Email</Label>
                <Input
                  id="landing-contact-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (submitted) setSubmitted(false)
                  }}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="landing-contact-message">Message</Label>
                <Textarea
                  id="landing-contact-message"
                  rows={4}
                  placeholder="How can we help you?"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (submitted) setSubmitted(false)
                  }}
                />
              </div>

              {error ? (
                <p className="text-xs font-medium text-destructive">{error}</p>
              ) : null}

              {submitted ? (
                <p className="flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400">
                  <RiCheckLine className="size-4" />
                  <span>Thanks for reaching out — we&apos;ll reply soon.</span>
                </p>
              ) : null}

              <Button type="submit" className="w-full font-semibold">
                Send
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
