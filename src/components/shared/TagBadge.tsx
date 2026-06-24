import { Badge } from '../ui/Badge';
import { cn } from '../../utils';

interface TagBadgeProps {
  tag: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function TagBadge({ tag, active = false, onClick, className }: TagBadgeProps) {
  const displayTag = tag.startsWith('#') ? tag : `#${tag}`;
  
  if (onClick) {
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className={cn(
          "focus-ring text-[11px] font-bold px-2 py-0.5 rounded-md border select-none transition-all duration-150 cursor-pointer hover:scale-105 active:scale-95",
          active
            ? "bg-primary/10 border-primary text-primary shadow-sm shadow-primary/5"
            : "bg-secondary/40 border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary",
          className
        )}
      >
        {displayTag}
      </button>
    );
  }

  return (
    <Badge 
      variant="secondary" 
      className={cn(
        "text-[10px] font-bold bg-secondary/50 border-border/80 text-muted-foreground select-none py-0.5 px-2", 
        className
      )}
    >
      {displayTag}
    </Badge>
  );
}
