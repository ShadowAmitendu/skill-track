import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function BentoGrid({
  className,
  children,
}: {
  className?: string
  children?: ReactNode
}) {
  return (
    <div
      className={cn(
        'mx-auto grid max-w-6xl grid-cols-1 gap-4 md:auto-rows-[17.5rem] md:grid-cols-3',
        className
      )}
    >
      {children}
    </div>
  )
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
  footer,
}: {
  className?: string
  title?: string | ReactNode
  description?: string | ReactNode
  header?: ReactNode
  icon?: ReactNode
  footer?: ReactNode
}) {
  return (
    <div
      className={cn(
        'group/bento relative row-span-1 flex flex-col justify-between space-y-4 rounded-2xl border border-border/80 bg-card p-5 text-card-foreground shadow-sm transition duration-200 hover:shadow-md',
        className
      )}
    >
      {header}
      <div className="transition duration-200 group-hover/bento:translate-x-1">
        <div className="flex items-center gap-2">
          {icon}
          <div className="font-sans text-base font-semibold text-foreground">
            {title}
          </div>
        </div>
        <div className="mt-1.5 font-sans text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {description}
        </div>
        {footer ? <div className="mt-3">{footer}</div> : null}
      </div>
    </div>
  )
}
