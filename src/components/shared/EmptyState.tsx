import { 
  FileText, 
  Search, 
  FolderOpen, 
  Database, 
  UserX, 
  AlertCircle 
} from 'lucide-react';
import { cn } from '../../utils';

interface EmptyStateProps {
  type: 'feed' | 'search' | 'profile' | 'post-404' | 'user-404' | 'auth-error';
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  type,
  title,
  description,
  actionText,
  onAction,
  className
}: EmptyStateProps) {
  
  const getIcon = () => {
    switch (type) {
      case 'feed':
        return FileText;
      case 'search':
        return Search;
      case 'profile':
        return FolderOpen;
      case 'post-404':
        return Database;
      case 'user-404':
        return UserX;
      case 'auth-error':
        return AlertCircle;
    }
  };

  const getDefaults = () => {
    switch (type) {
      case 'feed':
        return {
          title: 'No conversations yet',
          description: 'Be the first to gather around the campfire and share your thoughts.',
          actionText: 'Write the first post'
        };
      case 'search':
        return {
          title: 'No discussions found',
          description: 'Try checking your spelling or search for alternative keywords.',
          actionText: 'Clear search'
        };
      case 'profile':
        return {
          title: 'No posts published',
          description: 'This user hasn\'t shared any discussions yet.',
          actionText: undefined
        };
      case 'post-404':
        return {
          title: 'Discussion not found',
          description: 'The post you are looking for does not exist or has been deleted.',
          actionText: 'Back to feed'
        };
      case 'user-404':
        return {
          title: 'Profile not found',
          description: 'We couldn\'t locate a creator with that username.',
          actionText: 'Back to feed'
        };
      case 'auth-error':
        return {
          title: 'Authentication failed',
          description: 'The username or email entered could not be verified.',
          actionText: 'Try again'
        };
    }
  };

  const defaults = getDefaults();
  const Icon = getIcon();
  const displayTitle = title || defaults.title;
  const displayDescription = description || defaults.description;
  const displayActionText = actionText || defaults.actionText;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 border border-dashed border-border/80 rounded-xl bg-card/40 max-w-lg mx-auto my-8",
        className
      )}
    >
      <div 
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-secondary/80 text-primary border border-border/20",
          type === 'auth-error' && "bg-red-50 text-red-500 border-red-100"
        )}
      >
        <Icon className="w-5 h-5" strokeWidth={1.8} />
      </div>

      <h3 className="text-sm font-bold text-foreground mb-1 tracking-tight">
        {displayTitle}
      </h3>
      <p className="text-xs text-muted-foreground mb-6 max-w-sm leading-relaxed">
        {displayDescription}
      </p>

      {displayActionText && onAction && (
        <button
          onClick={onAction}
          className={cn(
            "focus-ring px-4 py-2 text-xs font-semibold rounded-lg bg-secondary hover:bg-muted text-foreground transition-all duration-150 border border-border/60 hover:border-border cursor-pointer",
            type === 'auth-error' && "bg-red-50 hover:bg-red-100 text-red-600 border-red-200"
          )}
        >
          {displayActionText}
        </button>
      )}
    </div>
  );
}
