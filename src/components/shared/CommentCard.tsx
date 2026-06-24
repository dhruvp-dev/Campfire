import { Link } from 'react-router-dom';
import type { Comment, User } from '../../types';
import { Avatar } from '../ui/Avatar';
import { formatDate } from '../../utils';

interface CommentCardProps {
  comment: Comment;
  author: User;
}

export function CommentCard({ comment, author }: CommentCardProps) {
  return (
    <div className="flex gap-3 py-4 border-b border-border/30 last:border-0 items-start">
      <Link 
        to={`/profile/${author.username}`} 
        className="focus-ring rounded-full shrink-0"
      >
        <Avatar
          src={author.avatarUrl}
          alt={author.name}
          className="h-8 w-8 border border-border/60 hover:border-primary/40 transition-colors"
          fallback={author.name.slice(0, 2)}
        />
      </Link>

      <div className="flex-1 min-w-0">
        {/* Author Header */}
        <div className="flex items-center gap-1.5 mb-1 flex-wrap">
          <Link
            to={`/profile/${author.username}`}
            className="text-xs font-bold text-foreground hover:text-primary transition-colors truncate"
          >
            {author.name}
          </Link>
          <span className="text-[10px] text-muted-foreground truncate">@{author.username}</span>
          <span className="text-[10px] text-muted-foreground/60">•</span>
          <time className="text-[10px] text-muted-foreground" dateTime={comment.createdAt}>
            {formatDate(comment.createdAt)}
          </time>
        </div>
        
        {/* Role if present */}
        {author.role && (
          <p className="text-[9px] text-muted-foreground/80 leading-none mb-2 truncate">
            {author.role}
          </p>
        )}

        {/* Comment Text */}
        <div className="text-xs text-foreground/90 leading-relaxed whitespace-pre-line font-normal">
          {comment.content}
        </div>
      </div>
    </div>
  );
}
