import type { MouseEvent } from 'react'
import { RiArrowRightUpLine, RiBookMarkedLine } from '@remixicon/react'
import { Link } from 'react-router-dom'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ROUTES } from '@/routes/paths'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_COLUMNS = [
  {
    title: 'Landing',
    links: [
      { label: 'Overview', href: '#hero' },
      { label: 'Portal Preview', href: '#showcase' },
      { label: 'Ecosystem', href: '#highlights' },
      { label: 'Platform Grid', href: '#features' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Student Portal',
    links: [
      { label: 'Dashboard', href: ROUTES.student.dashboard },
      { label: 'All Courses', href: ROUTES.student.courses },
      { label: 'Career Roles', href: ROUTES.student.allRoles },
      { label: 'Helper AI', href: ROUTES.student.helperAi },
    ],
  },
  {
    title: 'Provider & Admin',
    links: [
      { label: 'Provider Studio', href: ROUTES.provider.dashboard },
      { label: 'Provider Courses', href: ROUTES.provider.courses },
      { label: 'Admin Console', href: ROUTES.admin.dashboard },
      { label: 'Pending Review', href: ROUTES.admin.pendingReview },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign in', href: ROUTES.public.login },
      { label: 'Create account', href: ROUTES.public.register },
      { label: 'Feedback Center', href: ROUTES.student.feedback },
    ],
  },
]

interface LandingFooterProps {
  onSignInClick?: (event: MouseEvent<HTMLElement>) => void
}

export function LandingFooter({ onSignInClick }: LandingFooterProps) {
  return (
    <footer className="relative w-full overflow-hidden border-t border-border/60 bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_2fr]">
          <div className="space-y-4">
            <Link
              to={ROUTES.public.home}
              className="inline-flex items-center gap-2 text-base font-semibold tracking-tight"
            >
              <span className="flex size-6 items-center justify-center rounded-md bg-sky-600 text-white">
                <RiBookMarkedLine className="size-3.5" />
              </span>
              <span>Skill-Track</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Unified career readiness, verified skill mapping, and course
              delivery across Student, Provider, and Admin portals.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to={ROUTES.public.register}
                className={cn(
                  buttonVariants({ size: 'sm' }),
                  'rounded-full bg-sky-600 text-white hover:bg-sky-600/90'
                )}
              >
                Get started
                <RiArrowRightUpLine className="size-3.5" />
              </Link>
              <Link
                to={ROUTES.public.login}
                onClick={onSignInClick}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'sm' }),
                  'rounded-full'
                )}
              >
                Sign in
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="space-y-3">
                <div className="text-xs font-semibold tracking-wider text-foreground uppercase">
                  {column.title}
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      {item.href.startsWith('#') ? (
                        <a
                          href={item.href}
                          className="transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          to={item.href}
                          onClick={
                            item.href === ROUTES.public.login
                              ? onSignInClick
                              : undefined
                          }
                          className="transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          <span>
            © {CURRENT_YEAR} Skill-Track. Built for structured career readiness.
          </span>
        </div>
      </div>

      <div
        className="pointer-events-none mx-auto max-w-7xl overflow-hidden px-3 pt-2 pb-4 select-none sm:px-6"
        aria-hidden="true"
      >
        <div className="bg-gradient-to-b from-foreground/20 via-foreground/10 to-transparent bg-clip-text text-center text-[clamp(3.25rem,13.5vw,11.5rem)] leading-[0.84] font-black tracking-tighter text-transparent uppercase">
          SKILL-TRACK
        </div>
      </div>
    </footer>
  )
}
