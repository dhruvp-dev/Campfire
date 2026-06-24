import { Link, useNavigate } from 'react-router-dom';
import { MessageSquare, Share2, Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Post, User } from '../../types';
import { usePosts } from '../../hooks/usePosts';
import { ImageWithSkeleton } from './ImageWithSkeleton';
import { TagBadge } from './TagBadge';
import { LikeButton } from './LikeButton';
import { Avatar } from '../ui/Avatar';
import { useToast } from '../ui/Toast';
import { formatDate } from '../../utils';
import { cn } from '../../utils';

interface PostCardProps {
  post: Post;
  author: User;
  onTagClick?: (tag: string) => void;
}

export function PostCard({ post, author, onTagClick }: PostCardProps) {
  const { isPostLiked, likePost, isPostBookmarked, toggleBookmarkPost } = usePosts();
  const { toast } = useToast();
  const navigate = useNavigate();

  const isBookmarked = isPostBookmarked(post.id);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const url = `${window.location.origin}/post/${post.id}`;
    navigator.clipboard.writeText(url).then(() => {
      toast('Copied discussion link to clipboard!', 'success');
    }).catch(() => {
      toast('Failed to copy link', 'error');
    });
  };

  const handleCardClick = () => {
    navigate(`/post/${post.id}`);
  };

  const handleTagClick = (tag: string) => {
    if (onTagClick) {
      onTagClick(tag);
    } else {
      navigate(`/feed?tag=${encodeURIComponent(tag)}`);
    }
  };

  return (
    <motion.article
      onClick={handleCardClick}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
      className="group relative flex flex-col rounded-xl border border-border/80 bg-card p-6 md:p-8 hover:border-foreground/20 hover:shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all cursor-pointer overflow-hidden w-full select-none"
    >
      {/* 1. Author Row */}
      <div className="flex items-center gap-3 mb-5">
        <Link
          to={`/profile/${author.username}`}
          onClick={(e) => e.stopPropagation()}
          className="focus-ring rounded-full shrink-0"
        >
          <Avatar 
            src={author.avatarUrl} 
            alt={author.name}
            className="h-8 w-8 border border-border/60 hover:border-primary/40 transition-colors"
            fallback={author.name.slice(0, 2)}
          />
        </Link>

        <div className="flex-1 min-w-0 font-ui">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Link
              to={`/profile/${author.username}`}
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-bold text-foreground hover:text-primary transition-colors truncate"
            >
              {author.name}
            </Link>
            <span className="text-[10px] text-muted-foreground truncate">@{author.username}</span>
            <span className="text-[10px] text-muted-foreground/60">•</span>
            <time dateTime={post.createdAt} className="text-[10px] text-muted-foreground/80 font-medium">
              {formatDate(post.createdAt)}
            </time>
          </div>
          <p className="text-[10px] text-muted-foreground/80 truncate font-medium">{author.role}</p>
        </div>
      </div>

      {/* 2. Title & Excerpt */}
      <div className="flex-1 space-y-2">
        <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug tracking-tight font-heading group-hover:text-primary transition-colors">
          {post.title}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground/90 leading-relaxed font-body line-clamp-3">
          {post.content}
        </p>
      </div>

      {/* 3. Media Image (Only if present) */}
      {post.imageUrl && (
        <div className="mt-5 overflow-hidden rounded-xl border border-border/40 aspect-[2.8/1] w-full relative">
          <ImageWithSkeleton
            src={post.imageUrl}
            alt={post.title}
            className="group-hover:scale-[1.01] duration-500 ease-out object-cover"
          />
        </div>
      )}

      {/* 4. Topics/Tags (if present) */}
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-5 font-ui">
          {post.tags.map((tag) => (
            <TagBadge
              key={tag}
              tag={tag}
              onClick={() => handleTagClick(tag)}
            />
          ))}
        </div>
      )}

      {/* 5. Engagement Row (Actions) */}
      <div className="flex items-center justify-between border-t border-border/30 pt-4 mt-6 font-ui">
        <div className="flex items-center gap-2">
          <LikeButton
            isLiked={isPostLiked(post.id)}
            likesCount={post.likes}
            onLike={() => likePost(post.id)}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/post/${post.id}#comments`);
            }}
            className="focus-ring inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-150 cursor-pointer select-none"
            aria-label={`View comments. Total comments: ${post.comments}`}
          >
            <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" />
            <span>{post.comments}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Bookmark Toggle Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmarkPost(post.id);
              toast(isBookmarked ? 'Removed from bookmarks' : 'Added to bookmarks', 'success');
            }}
            className={cn(
              "focus-ring p-2 rounded-lg border transition-all duration-150 cursor-pointer select-none",
              isBookmarked 
                ? "bg-primary/5 border-primary/20 text-primary hover:bg-primary/10" 
                : "border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark discussion"}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? "currentColor" : "none"} />
          </button>

          <button
            onClick={handleShare}
            className="focus-ring p-2 rounded-lg border border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-150 cursor-pointer"
            aria-label="Share discussion"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
