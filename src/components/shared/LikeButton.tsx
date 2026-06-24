import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { cn } from '../../utils';

interface LikeButtonProps {
  isLiked: boolean;
  likesCount: number;
  onLike: () => void;
  className?: string;
}

export function LikeButton({ isLiked, likesCount, onLike, className }: LikeButtonProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onLike();
      }}
      className={cn(
        "focus-ring inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-150 cursor-pointer select-none group",
        isLiked
          ? "bg-red-50/40 border-red-200/60 text-red-500 hover:bg-red-50 shadow-sm shadow-red-500/[0.02]"
          : "bg-card border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary",
        className
      )}
      aria-label={isLiked ? `Unlike post. Total likes: ${likesCount}` : `Like post. Total likes: ${likesCount}`}
    >
      <motion.div
        whileTap={{ scale: 0.82 }}
        animate={isLiked ? { scale: [1, 1.25, 0.95, 1.05, 1] } : { scale: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="shrink-0"
      >
        <Heart
          size={14}
          strokeWidth={1.8}
          fill={isLiked ? "currentColor" : "none"}
          className={cn(
            "transition-colors duration-150",
            isLiked ? "text-red-500" : "text-muted-foreground group-hover:text-foreground"
          )}
        />
      </motion.div>

      {/* Animate count changes using simple vertical slide */}
      <div className="overflow-hidden relative h-4 min-w-[12px] flex items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={likesCount}
            initial={{ y: isLiked ? 10 : -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: isLiked ? -10 : 10, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="text-[11px] font-bold block"
          >
            {likesCount}
          </motion.span>
        </AnimatePresence>
      </div>
    </button>
  );
}
