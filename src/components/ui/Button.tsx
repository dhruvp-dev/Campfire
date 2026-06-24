import React from 'react';
import { cn } from '../../utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', isLoading, children, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center font-semibold rounded-lg transition-all focus-ring disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer duration-150 hover:scale-[1.02] active:scale-[0.98]";
    
    const variants = {
      default: "bg-primary text-primary-foreground hover:bg-primary/95 shadow-sm shadow-primary/10 border border-transparent",
      secondary: "bg-secondary text-secondary-foreground hover:bg-muted border border-border/60 hover:border-border",
      outline: "border border-border bg-transparent text-foreground hover:bg-secondary",
      ghost: "bg-transparent text-foreground hover:bg-secondary hover:text-foreground border border-transparent",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 border border-transparent",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs h-8",
      md: "px-4.5 py-2 text-sm h-10",
      lg: "px-6 py-3 text-base h-12",
      icon: "h-10 w-10 p-0 rounded-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
