import { cn } from '../../utils';

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-shimmer rounded bg-muted bg-gradient-to-r from-secondary via-muted to-secondary bg-[length:200%_100%] border border-border/10",
        className
      )}
      style={{
        backgroundImage: 'linear-gradient(90deg, #F5F2EE 25%, #EBE7E0 50%, #F5F2EE 75%)',
        backgroundSize: '200% 100%'
      }}
      {...props}
    />
  );
}
