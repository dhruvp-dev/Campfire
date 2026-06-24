import { type ReactNode } from 'react';
import { cn } from '../../utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, className, children }: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border/40 mb-8", className)}>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-heading mb-1">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs text-muted-foreground leading-normal">
            {subtitle}
          </p>
        )}
      </div>
      {children && (
        <div className="flex items-center gap-3 shrink-0">
          {children}
        </div>
      )}
    </div>
  );
}
