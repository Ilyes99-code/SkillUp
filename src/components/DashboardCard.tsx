import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProgressBar from './ProgressBar'

type DashboardCardProps = {
  title: string
  value: string | number
  description: string
  to: string
  actionLabel: string
  icon: LucideIcon
  progress?: number
}

export default function DashboardCard({
  title,
  value,
  description,
  to,
  actionLabel,
  icon: Icon,
  progress,
}: DashboardCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl bg-surface-lowest p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-on-surface-variant">
            {title}
          </p>

          <p className="mt-2 text-3xl font-extrabold tracking-tight text-on-surface">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={22} aria-hidden="true" />
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-on-surface-variant">
        {description}
      </p>

      {progress !== undefined && (
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold">
            <span className="text-on-surface-variant">
              Progression
            </span>

            <span className="text-primary">
              {progress} %
            </span>
          </div>

          <ProgressBar value={progress} label={`Progression de ${title}`} />
        </div>
      )}

      <Link
        to={to}
        className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-primary transition-colors hover:text-secondary focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {actionLabel}

        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </article>
  )
}