import {
  type ComponentPropsWithoutRef,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from 'react'
import {
  RiArrowRightLine,
  RiAwardLine,
  RiBookMarkedLine,
  RiBookOpenLine,
  RiCompass3Line,
  RiLoader4Line,
  RiShieldCheckLine,
  RiSparkling2Line,
} from '@remixicon/react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'

import CardNav from '@/components/reactbits/CardNav'
import GradientASCII from '@/components/reactbits/GradientASCII'
import Grainient from '@/components/reactbits/Grainient'
import TextLoop from '@/components/reactbits/TextLoop'
import { Badge } from '@/components/ui/badge'
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid'
import { buttonVariants } from '@/components/ui/button'
import { GlowingEffect } from '@/components/ui/glowing-effect'
import { HoverBorderGradient } from '@/components/ui/hover-border-gradient'
import { ParallaxHeroImages } from '@/components/ui/parallax-hero-images'
import { cn } from '@/lib/utils'
import { LandingContactSection } from '@/public/LandingContactSection'
import { LandingFooter } from '@/public/LandingFooter'
import { LandingPreviewWindow } from '@/public/LandingPreviewWindow'
import { LandingVoxelHorizon } from '@/public/LandingVoxelHorizon'
import { ROUTES } from '@/routes/paths'

const HERO_PARALLAX_IMAGES = [
  'https://assets.aceternity.com/components/hero-section-with-mesh-gradient.webp',
  'https://assets.aceternity.com/components/3d-globe.webp',
  'https://assets.aceternity.com/components/keyboard-2.webp',
  'https://assets.aceternity.com/components/hero-1.webp',
  'https://assets.aceternity.com/components/hero-2.webp',
  'https://assets.aceternity.com/components/hero-3.webp',
]

const SIGN_IN_ENTRY_DELAY_MS = 550

function RouterCardLink({
  href = '#',
  ...rest
}: ComponentPropsWithoutRef<'a'> & { href?: string }) {
  if (href.startsWith('#') || /^(https?:|mailto:|tel:)/.test(href)) {
    return <a href={href} {...rest} />
  }
  return <Link to={href} {...rest} />
}

export default function LandingPage() {
  const navigate = useNavigate()
  const [isOpeningSignIn, setIsOpeningSignIn] = useState(false)
  const signInTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (signInTimerRef.current !== null) {
        window.clearTimeout(signInTimerRef.current)
      }
    }
  }, [])

  const handleOpenSignIn = (event: MouseEvent<HTMLElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    event.preventDefault()
    if (isOpeningSignIn) return
    setIsOpeningSignIn(true)
    void import('@/pages/auth/LoginPage')
    signInTimerRef.current = window.setTimeout(() => {
      navigate(ROUTES.public.login)
    }, SIGN_IN_ENTRY_DELAY_MS)
  }

  return (
    <main className="dark min-h-svh w-full overflow-x-clip bg-background text-foreground">
      <div className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:px-6">
        <div className="pointer-events-auto">
          <CardNav
            logo={
              <span className="text-base font-semibold tracking-tight">
                Skill-Track
              </span>
            }
            logoAlt="Skill-Track Home"
            logoHref={ROUTES.public.home}
            showMenu={false}
            maxWidth={1024}
            secondaryCta={{
              label: 'Login',
              href: ROUTES.public.login,
              onClick: handleOpenSignIn,
            }}
            cta={{ label: 'Register', href: ROUTES.public.register }}
            theme="dark"
            surface="glass"
            accentColor="#2563eb"
            linkComponent={RouterCardLink}
          />
        </div>
      </div>

      <section id="hero" className="relative w-full">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[760px] w-full overflow-hidden sm:h-[860px] md:h-[940px]"
          aria-hidden="true"
        >
          <div className="relative h-full w-full bg-[#050918] [mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)]">
            <GradientASCII
              colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}
              shape="horizon"
              characters=" =+xX0S8#@"
              cellSize={18}
              density={0.8}
              lightMode={false}
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(6,13,36,0.28)_0%,transparent_72%)]" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent via-background/70 to-background sm:h-56 md:h-64" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pt-28 text-center sm:px-6 sm:pt-32 md:pt-36">
            <HoverBorderGradient
              containerClassName="rounded-full"
              className="flex items-center gap-2 px-3.5 py-1 text-xs font-medium tracking-wide"
            >
              <RiSparkling2Line className="size-3.5 text-sky-300" />
              <span>Unified Career &amp; Skill Readiness</span>
            </HoverBorderGradient>

            <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(15,23,42,0.24)] sm:text-5xl md:text-6xl md:leading-[1.08]">
              Track every skill,
              <br />
              launch every career
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-balance text-white/95 drop-shadow-[0_1px_12px_rgba(15,23,42,0.25)] sm:text-base">
              Skill-Track gives learners, course providers, and admins one
              workspace for role readiness, curated courses, and measurable skill
              growth.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={ROUTES.public.register}
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'rounded-full bg-white px-6 font-semibold text-slate-950 shadow-sm hover:bg-white/90'
                )}
              >
                Get started
                <RiArrowRightLine className="size-4" />
              </Link>
              <Link
                to={ROUTES.public.login}
                onClick={handleOpenSignIn}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'rounded-full border-white/45 bg-white/15 px-6 font-medium text-white backdrop-blur-md hover:bg-white/25 hover:text-white'
                )}
              >
                Sign in
              </Link>
            </div>

            <p className="mt-3 text-xs font-medium text-white/85">
              Student, Course Provider &amp; Admin portals · Automatic role
              routing
            </p>

            <div className="mt-10 w-full sm:mt-12 md:mt-14">
              <LandingPreviewWindow />
            </div>
        </div>
      </section>

      <section
        id="highlights"
        aria-label="Skill-Track ecosystem highlights"
        className="relative mt-0 w-full overflow-hidden bg-[#060d24] pt-12 pb-24 text-white sm:pt-14 sm:pb-28"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="h-full w-full [mask-image:radial-gradient(ellipse_92%_86%_at_50%_46%,black_44%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_92%_86%_at_50%_46%,black_44%,transparent_100%)]">
            <Grainient
              colors={['#060d24', '#102454', '#1e3fd8', '#38bdf8', '#a5d8ff']}
              type="radial"
              speed={0.85}
              flow={0.9}
              softness={1}
              silk={0.42}
              grainAmount={0.14}
              grainSize={1.25}
              grainAnimated
              interactive
              clickSwirl
              lightMode={false}
            />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(6,13,36,0.78)_100%)]" />
          <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-background to-transparent sm:h-14" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background via-background/70 to-transparent sm:h-28" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="size-[260px] rounded-full border border-sky-300/20 bg-sky-400/[0.04] backdrop-blur-[1px] sm:size-[360px]" />
          <div className="absolute size-[380px] rounded-full border border-sky-200/15 sm:size-[520px]" />
          <div className="absolute size-[520px] rounded-full border border-white/10 sm:size-[700px]" />
        </div>

        <div className="pointer-events-none absolute -top-14 -right-40 z-20 w-[420px] rotate-[26deg] sm:-top-12 sm:-right-32 sm:w-[820px] sm:rotate-[24deg]">
          <TextLoop
            text="Skill-Track ✦ Role Benchmarks ✦ Curated Courses ✦ Verified Readiness"
            shape="wave"
            speed={84}
            direction="forward"
            separator="✦"
            curviness={34}
            tilt={0}
            fontSize={22}
            fontWeight={800}
            letterSpacing={1.4}
            uppercase
            ribbon
            ribbonColor="#1e3fd8"
            ribbonWidth={46}
            edgeFade={0}
            cross={false}
            crossAngle={16}
            draggable={false}
            scrollBoost={0}
            outline={false}
            pauseOnHover={false}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl text-left">
            <Badge
              variant="outline"
              className="rounded-full border-sky-300/35 bg-white/10 px-3 py-1 text-xs text-sky-100 backdrop-blur-md"
            >
              Connected Ecosystem
            </Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Live skill intelligence connecting every learner and course
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-sky-100/80 sm:text-base">
              Match verified student proficiency with accredited courses and
              up-to-date role matrices across every portal.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                'React & TypeScript',
                'Cloud Architecture',
                'System Design',
                'Data Pipelines',
                'Role Matrices',
                'Verified Badges',
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-sky-100 shadow-sm backdrop-blur-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid w-full grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-left backdrop-blur-md">
              <div className="text-[11px] font-medium text-sky-200/80">
                Role Alignment
              </div>
              <div className="mt-1 text-sm font-semibold text-white">
                36+ Calibrated Matrices
              </div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-left backdrop-blur-md">
              <div className="text-[11px] font-medium text-sky-200/80">
                Provider Catalogs
              </div>
              <div className="mt-1 text-sm font-semibold text-white">
                Skill-Tagged Curricula
              </div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3.5 text-left backdrop-blur-md">
              <div className="text-[11px] font-medium text-sky-200/80">
                Learner Readiness
              </div>
              <div className="mt-1 text-sm font-semibold text-white">
                Real-Time Gap Roadmaps
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="mx-auto w-full max-w-6xl px-4 pt-14 pb-8 sm:px-6 sm:pt-18 sm:pb-10"
      >
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
            Built for every role
          </Badge>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Three connected portals on one platform
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Jump straight into any workspace or register a new profile with
            OTP-verified onboarding.
          </p>
        </div>

        <BentoGrid>
          <div className="relative rounded-2xl border border-border/70 p-1.5 md:col-span-2">
            <GlowingEffect
              spread={40}
              glow={false}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={2}
            />
            <BentoGridItem
              className="h-full border-0 bg-card/95 shadow-none hover:shadow-none"
              icon={<RiCompass3Line className="size-4 text-sky-600" />}
              title="Student Career Readiness"
              description="Map verified skills against target roles, close capability gaps, and track roadmap milestones in real time."
              header={
                <div className="flex flex-1 flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-gradient-to-br from-sky-500/10 via-blue-500/5 to-transparent p-4">
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-muted-foreground">
                      Frontend Engineer Readiness
                    </div>
                    <div className="text-2xl font-bold tracking-tight">
                      84% Match
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="outline">System Design</Badge>
                  </div>
                </div>
              }
              footer={
                <Link
                  to={ROUTES.student.dashboard}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Open Student Portal
                  <RiArrowRightLine className="size-3.5" />
                </Link>
              }
            />
          </div>

          <div className="relative rounded-2xl border border-border/70 p-1.5 md:col-span-1">
            <GlowingEffect
              spread={40}
              glow={false}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={2}
            />
            <BentoGridItem
              className="h-full border-0 bg-card/95 shadow-none hover:shadow-none"
              icon={<RiBookOpenLine className="size-4 text-emerald-600" />}
              title="Course Provider Studio"
              description="Publish skill-tagged courses, monitor cohort completion, and respond to structured learner feedback."
              header={
                <div className="flex flex-1 flex-col justify-center rounded-xl border border-border/60 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent p-4">
                  <div className="text-xs font-medium text-muted-foreground">
                    Catalog Rating
                  </div>
                  <div className="mt-1 text-2xl font-bold tracking-tight">
                    4.9 / 5.0
                  </div>
                </div>
              }
              footer={
                <Link
                  to={ROUTES.provider.dashboard}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Open Provider Portal
                  <RiArrowRightLine className="size-3.5" />
                </Link>
              }
            />
          </div>

          <div className="relative rounded-2xl border border-border/70 p-1.5 md:col-span-1">
            <GlowingEffect
              spread={40}
              glow={false}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={2}
            />
            <BentoGridItem
              className="h-full border-0 bg-card/95 shadow-none hover:shadow-none"
              icon={<RiShieldCheckLine className="size-4 text-indigo-600" />}
              title="Admin Governance"
              description="Calibrate role skill matrices, review provider course submissions, and oversee user cohorts."
              header={
                <div className="flex flex-1 flex-col justify-center rounded-xl border border-border/60 bg-gradient-to-br from-indigo-500/10 via-sky-500/5 to-transparent p-4">
                  <div className="text-xs font-medium text-muted-foreground">
                    Verified Role Benchmarks
                  </div>
                  <div className="mt-1 text-2xl font-bold tracking-tight">
                    36 Roles Live
                  </div>
                </div>
              }
              footer={
                <Link
                  to={ROUTES.admin.dashboard}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Open Admin Portal
                  <RiArrowRightLine className="size-3.5" />
                </Link>
              }
            />
          </div>

          <div className="relative rounded-2xl border border-border/70 p-1.5 md:col-span-2">
            <GlowingEffect
              spread={40}
              glow={false}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={2}
            />
            <BentoGridItem
              className="h-full border-0 bg-card/95 shadow-none hover:shadow-none"
              icon={<RiAwardLine className="size-4 text-sky-600" />}
              title="Guided Onboarding & Automatic Routing"
              description="Start with an OTP-verified signup tailored to Student or Course Provider goals, then sign in once anytime."
              header={
                <div className="grid flex-1 grid-cols-3 gap-2 rounded-xl border border-border/60 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-transparent p-4">
                  <div className="rounded-lg border border-border/60 bg-background/80 p-2.5">
                    <div className="text-[11px] text-muted-foreground">Step 1</div>
                    <div className="mt-0.5 text-xs font-semibold">Pick Path</div>
                  </div>
                  <div className="rounded-lg border border-border/60 bg-background/80 p-2.5">
                    <div className="text-[11px] text-muted-foreground">Step 2</div>
                    <div className="mt-0.5 text-xs font-semibold">Verify OTP</div>
                  </div>
                  <div className="rounded-lg border border-border/60 bg-background/80 p-2.5">
                    <div className="text-[11px] text-muted-foreground">Step 3</div>
                    <div className="mt-0.5 text-xs font-semibold">Start Roadmap</div>
                  </div>
                </div>
              }
              footer={
                <div className="flex flex-wrap gap-2">
                  <Link
                    to={ROUTES.public.register}
                    className={buttonVariants({ size: 'sm' })}
                  >
                    Create account
                  </Link>
                  <Link
                    to={ROUTES.public.login}
                    onClick={handleOpenSignIn}
                    className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                  >
                    Login
                  </Link>
                </div>
              }
            />
          </div>
        </BentoGrid>
      </section>

      <section
        id="parallax-showcase"
        aria-label="Interactive Skill-Track preview gallery"
        className="relative flex min-h-[540px] w-full items-center justify-center overflow-hidden bg-background py-24 sm:min-h-[620px]"
      >
        <ParallaxHeroImages images={HERO_PARALLAX_IMAGES} />
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 text-center">
          <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
            Interactive Workspace
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] dark:drop-shadow-[0_0_20px_rgba(0,0,0,0.85)] sm:text-5xl">
            Every skill milestone, right where you work.
          </h2>
          <p className="max-w-md text-sm text-muted-foreground drop-shadow-[0_0_12px_rgba(255,255,255,0.75)] dark:drop-shadow-[0_0_12px_rgba(0,0,0,0.75)] sm:text-base">
            Move your cursor to explore layered workspace snapshots across
            courses, roadmaps, and readiness reviews.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={ROUTES.public.register}
              className={cn(buttonVariants({ size: 'default' }), 'rounded-full px-5')}
            >
              Get started
              <RiArrowRightLine className="size-4" />
            </Link>
            <Link
              to={ROUTES.public.login}
              onClick={handleOpenSignIn}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'default' }),
                'rounded-full bg-background/80 px-5 backdrop-blur-sm'
              )}
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>

      <LandingContactSection />
      <LandingVoxelHorizon />
      <LandingFooter onSignInClick={handleOpenSignIn} />

      <AnimatePresence>
        {isOpeningSignIn ? (
          <motion.div
            key="signin-handoff"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-background/90 backdrop-blur-md"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm">
              <RiBookMarkedLine className="size-5" />
            </span>
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <RiLoader4Line className="size-4 animate-spin text-sky-600 motion-reduce:animate-none" />
              <span>Opening sign in…</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  )
}
