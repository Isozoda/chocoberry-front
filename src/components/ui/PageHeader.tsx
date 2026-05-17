import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface PageHeaderProps {
  title: string
  description?: string
  action?: ReactNode
  icon?: LucideIcon
  className?: string
  children?: ReactNode
}

export function PageHeader({ title, description, action, icon: Icon, className, children }: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6', className)}>
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="rounded-lg bg-primary/10 p-2 flex-shrink-0">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        )}
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{title}</h1>
          {description && <p className="text-muted-foreground text-xs sm:text-sm mt-0.5">{description}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto justify-start sm:justify-end">
        {children}
        {action}
      </div>
    </div>
  )
}
