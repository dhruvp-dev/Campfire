import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, UserPlus, UserMinus } from 'lucide-react';
import { usePosts } from '../hooks/usePosts';
import { useComments } from '../hooks/useComments';
import { useAuth } from '../hooks/useAuth';
import { PageWrapper } from '../components/layout/PageWrapper';
import { ImageWithSkeleton } from '../components/shared/ImageWithSkeleton';
import { TagBadge } from '../components/shared/TagBadge';
import { LikeButton } from '../components/shared/LikeButton';
import { CommentCard } from '../components/shared/CommentCard';
import { EmptyState } from '../components/shared/EmptyState';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';
import { useToast } from '../components/ui/Toast';
import { formatDate } from '../utils';
import { useDocumentTitle } from '../hooks/useDocumentTitle';


export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { posts, getPostAuthor, isPostLiked, likePost, trackPostView } = usePosts();
  const { currentUser, isFollowing, followCreator } = useAuth();
  const { toast } = useToast();

  const [commentText, setCommentText] = useState('');

  // Find target post
  const post = posts.find((p) => p.id === id);
  const { comments, addComment } = useComments(post?.id || '');

  // Dynamic Page Title
  useDocumentTitle(post ? `${post.title} | Campfire` : 'Campfire');

  // Track page view once when post is resolved
  useEffect(() => {
    if (post) {
      trackPostView(post.id);
    }
  }, [post, trackPostView]);

  // Handle missing post
  if (!post) {
    return (
      <PageWrapper>
        <EmptyState
          type="post-404"
          onAction={() => navigate('/feed')}
        />
      </PageWrapper>
    );
  }

  const author = getPostAuthor(post.authorId);

  if (!author) return null;

  const isMe = currentUser?.id === author.id;
  const following = isFollowing(author.id);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    addComment(commentText.trim());
    toast('Comment published!', 'success');
    setCommentText('');
  };

  return (
    <PageWrapper>
      {/* Back Button */}
      <div className="mb-6">
        <Link
          to="/feed"
          className="focus-ring inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors py-1.5 select-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Discussions
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Post Details */}
        <article className="lg:col-span-8 space-y-6">
          {/* Cover Image */}
          {post.imageUrl && (
            <ImageWithSkeleton
              src={post.imageUrl}
              alt={post.title}
              wrapperClassName="aspect-video w-full rounded-2xl border border-border/40 shadow-sm"
            />
          )}

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight font-heading leading-tight">
              {post.title}
            </h1>

            {/* Author Profile card block */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-border/80 bg-card/60">
              <div className="flex items-center gap-3">
                <Link to={`/profile/${author.username}`} className="focus-ring rounded-full shrink-0">
                  <Avatar
                    src={author.avatarUrl}
                    alt={author.name}
                    className="h-10 w-10 border border-border/60"
                    fallback={author.name.slice(0, 2)}
                  />
                </Link>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Link
                      to={`/profile/${author.username}`}
                      className="text-xs font-bold text-foreground hover:text-primary transition-colors"
                    >
                      {author.name}
                    </Link>
                    <span className="text-[10px] text-muted-foreground">@{author.username}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground truncate">{author.role}</p>
                </div>
              </div>

              {/* Follow Button */}
              {!isMe && currentUser && (
                <Button
                  variant={following ? "outline" : "secondary"}
                  size="sm"
                  onClick={() => followCreator(author.id)}
                  className="h-8 text-xs px-3"
                >
                  {following ? (
                    <UserMinus className="w-3 h-3 mr-1.5" />
                  ) : (
                    <UserPlus className="w-3 h-3 mr-1.5" />
                  )}
                  {following ? "Unfollow" : "Follow"}
                </Button>
              )}
            </div>
          </div>

          {/* Body content paragraphs */}
          <div className="text-sm text-foreground/95 leading-relaxed space-y-4 font-normal">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tag row */}
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-4">
              {post.tags.map((tag) => (
                <TagBadge 
                  key={tag} 
                  tag={tag} 
                  onClick={() => navigate(`/feed?tag=${encodeURIComponent(tag)}`)}
                />
              ))}
            </div>
          )}

          {/* Action Row */}
          <div className="flex items-center gap-3 border-y border-border/40 py-4 mt-8">
            <LikeButton
              isLiked={isPostLiked(post.id)}
              likesCount={post.likes}
              onLike={() => likePost(post.id)}
            />

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-muted-foreground border border-border/80 rounded-lg select-none">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{post.comments} comments</span>
            </div>

            <span className="text-[10px] text-muted-foreground/60 ml-auto font-medium">
              Published {formatDate(post.createdAt)}
            </span>
          </div>

          {/* Comments section */}
          <div id="comments" className="space-y-6 pt-6">
            <h2 className="text-base font-bold text-foreground font-heading tracking-tight">
              Discussion Thread ({comments.length})
            </h2>

            {/* Add Comment Input */}
            {currentUser ? (
              <form onSubmit={handleCommentSubmit} className="flex gap-4 items-start pt-2">
                <Avatar
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="h-8 w-8 border border-border/60 shrink-0 mt-1"
                  fallback={currentUser.name.slice(0, 2)}
                />
                <div className="flex-1 space-y-3">
                  <Textarea
                    placeholder="Add your constructive feedback or questions..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    required
                    className="min-h-[80px]"
                  />
                  <Button type="submit" size="sm">
                    Reply
                  </Button>
                </div>
              </form>
            ) : (
              <div className="text-center p-4 border border-border bg-secondary/30 rounded-xl text-xs text-muted-foreground">
                <Link to="/signin" className="font-bold text-primary hover:underline">
                  Sign in
                </Link>{' '}
                to participate in the discussion thread.
              </div>
            )}

            {/* Comment list */}
            {comments.length > 0 ? (
              <div className="border border-border/60 rounded-2xl bg-card/20 px-5">
                {comments.map((comment) => {
                  const commentAuthor = getPostAuthor(comment.authorId);
                  if (!commentAuthor) return null;
                  return (
                    <CommentCard
                      key={comment.id}
                      comment={comment}
                      author={commentAuthor}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 border border-dashed border-border/60 rounded-2xl text-xs text-muted-foreground bg-card/20">
                No thoughts shared yet. Be the first to join the conversation!
              </div>
            )}

          </div>
        </article>

        {/* Right Column: Author Sidebar details */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm text-center">
            <Avatar
              src={author.avatarUrl}
              alt={author.name}
              className="h-16 w-16 mx-auto mb-4 border border-border/80 shadow-inner"
              fallback={author.name.slice(0, 2)}
            />
            <h3 className="text-sm font-bold text-foreground">{author.name}</h3>
            <p className="text-[10px] text-muted-foreground mb-3">@{author.username}</p>
            {author.role && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-primary/10 text-primary border border-primary/15 mb-3">
                {author.role}
              </span>
            )}
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              {author.bio}
            </p>

            <div className="grid grid-cols-2 gap-4 border-t border-border/40 pt-4 text-xs font-semibold text-muted-foreground">
              <div>
                <span className="text-foreground font-bold block text-sm">{author.followersCount}</span>
                <span>followers</span>
              </div>
              <div>
                <span className="text-foreground font-bold block text-sm">{author.followingCount}</span>
                <span>following</span>
              </div>
            </div>

            {!isMe && currentUser && (
              <Button
                variant={following ? "outline" : "default"}
                size="sm"
                onClick={() => followCreator(author.id)}
                className="w-full mt-4"
              >
                {following ? (
                  <UserMinus className="w-3 h-3 mr-1.5" />
                ) : (
                  <UserPlus className="w-3 h-3 mr-1.5" />
                )}
                {following ? "Unfollow Creator" : "Follow Creator"}
              </Button>
            )}
          </div>
        </aside>
      </div>
    </PageWrapper>
  );
}
