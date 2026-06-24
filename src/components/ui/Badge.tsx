import React from 'react';
import { cn } from '../../utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'accent' | 'destructive';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold select-none border transition-colors duration-150";
  
  const variants = {
    default: "border-transparent bg-primary text-primary-foreground",
    secondary: "border-border bg-secondary text-secondary-foreground hover:bg-muted/80",
    outline: "border-border bg-transparent text-foreground",
    accent: "border-primary/15 bg-primary/5 text-primary",
    destructive: "border-transparent bg-destructive text-destructive-foreground",
  };

  return (
    <div
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    />
  );
}
