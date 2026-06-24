import { Link, useNavigate } from 'react-router-dom';
import { MessageSquare, Share2 } from 'lucide-react';
import type { Post, User } from '../../types';
import { usePosts } from '../../hooks/usePosts';
import { ImageWithSkeleton } from './ImageWithSkeleton';
import { TagBadge } from './TagBadge';
import { LikeButton } from './LikeButton';
import { Avatar } from '../ui/Avatar';
import { useToast } from '../ui/Toast';
import { formatDate } from '../../utils';

interface PostCardProps {
  post: Post;
  author: User;
  onTagClick?: (tag: string) => void;
}

export function PostCard({ post, author, onTagClick }: PostCardProps) {
  const { isPostLiked, likePost } = usePosts();
  const { toast } = useToast();
  const navigate = useNavigate();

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

  return (
    <article
      onClick={handleCardClick}
      className="group relative flex flex-col rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-200 hover:shadow-md hover:border-border/80 hover:translate-y-[-2px] cursor-pointer overflow-hidden"
    >
      {/* Cover Image */}
      {post.imageUrl && (
        <div className="overflow-hidden aspect-video w-full border-b border-border/40">
          <ImageWithSkeleton
            src={post.imageUrl}
            alt={post.title}
            className="group-hover:scale-[1.025] duration-500 ease-out"
          />
        </div>
      )}

      {/* Card Content Wrapper */}
      <div className="flex flex-col flex-1 p-5">
        {/* Author Header Row */}
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={`/profile/${author.username}`}
            onClick={(e) => e.stopPropagation()}
            className="focus-ring rounded-full shrink-0"
          >
            <Avatar 
              src={author.avatarUrl} 
              alt={author.name}
              className="h-9 w-9 border border-border/60 hover:border-primary/40 transition-colors"
              fallback={author.name.slice(0, 2)}
            />
          </Link>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <Link
                to={`/profile/${author.username}`}
                onClick={(e) => e.stopPropagation()}
                className="text-xs font-bold text-foreground hover:text-primary transition-colors truncate"
              >
                {author.name}
              </Link>
              <span className="text-[10px] text-muted-foreground truncate">@{author.username}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className="truncate">{author.role}</span>
              <span>•</span>
              <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
            </div>
          </div>
        </div>

        {/* Title & Preview */}
        <div className="flex-1">
          <h3 className="text-base font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors leading-snug tracking-tight font-heading">
            {post.title}
          </h3>
          <p className="text-xs text-muted-foreground/90 line-clamp-3 leading-relaxed mb-4">
            {post.content}
          </p>
        </div>

        {/* Tags Row */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.map((tag) => (
              <TagBadge
                key={tag}
                tag={tag}
                onClick={onTagClick ? () => onTagClick(tag) : undefined}
              />
            ))}
          </div>
        )}

        {/* Footer Actions Row */}
        <div className="flex items-center justify-between border-t border-border/30 pt-3 mt-auto">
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

          <button
            onClick={handleShare}
            className="focus-ring p-2 rounded-lg border border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-150 cursor-pointer"
            aria-label="Share discussion"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
