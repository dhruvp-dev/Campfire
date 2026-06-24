import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Heart, MessageSquare, FileText, Share2, Globe } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { usePosts } from '../hooks/usePosts';
import { useStore } from '../store/useStore';
import { trackEvent } from '../utils/analytics';
import { PageWrapper } from '../components/layout/PageWrapper';
import { ProfileHeader } from '../components/shared/ProfileHeader';
import { EmptyState } from '../components/shared/EmptyState';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import { Dialog } from '../components/ui/Dialog';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import { ImageWithSkeleton } from '../components/shared/ImageWithSkeleton';
import { LikeButton } from '../components/shared/LikeButton';
import { formatDate, cn } from '../utils';
import type { Post } from '../types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';


export default function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { users, updateProfile } = useAuth();
  const { posts, getPostAuthor } = usePosts();
  const likedPostsMap = useStore((state) => state.likedPosts);
  const comments = useStore((state) => state.comments);
  const { toast } = useToast();

  // Find user by username
  const user = users.find(
    (u) => u.username.toLowerCase() === username?.toLowerCase()
  );

  // Dynamic Page Title
  useDocumentTitle(user ? `${user.name} (@${user.username}) | Campfire` : 'Campfire');

  // Edit Profile States
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editBio, setEditBio] = useState('');

  // Track profile views
  useEffect(() => {
    if (user) {
      trackEvent('profile_viewed', { userId: user.id, username: user.username });
    }
  }, [user]);

  // Sync edit states
  useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditRole(user.role);
      setEditBio(user.bio);
    }
  }, [user]);

  if (!user) {
    return (
      <PageWrapper>
        <EmptyState
          type="user-404"
          onAction={() => navigate('/feed')}
        />
      </PageWrapper>
    );
  }

  // Authored Posts
  const userPosts = posts.filter((p) => p.authorId === user.id);

  // Liked Posts
  const likedPosts = posts.filter((p) => !!likedPostsMap[`${user.id}_${p.id}`]);

  // Comments Count
  const userCommentsCount = comments.filter((c) => c.authorId === user.id).length;

  // Likes Received Count
  const totalLikesReceived = userPosts.reduce((sum, p) => sum + p.likes, 0);

  // Topics/Tags from posts
  const topics = Array.from(new Set(userPosts.flatMap((p) => p.tags))).slice(0, 5);
  const displayTopics = topics.length > 0 ? topics : ['design', 'engineering', 'startups'];

  // Joined Date Helper
  const getJoinedDate = (userId: string) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const month = months[hash % 12];
    const year = 2024 + (hash % 2);
    return `Joined ${month} ${year}`;
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) {
      toast('Name is required', 'error');
      return;
    }
    updateProfile(editName, editRole, editBio);
    toast('Profile updated successfully!', 'success');
    setIsEditOpen(false);
  };

  // Activity Feed Items Builder
  const activityItems = [
    ...userPosts.map(p => ({
      id: p.id,
      type: 'published',
      title: 'Published a discussion',
      detail: p.title,
      date: p.createdAt,
      link: `/post/${p.id}`,
      excerpt: p.content as string | undefined,
    })),
    ...likedPosts.map(p => ({
      id: `like_${p.id}`,
      type: 'liked',
      title: 'Liked a discussion',
      detail: p.title,
      date: p.createdAt, // fallback
      link: `/post/${p.id}`,
      excerpt: undefined as string | undefined,
    })),
    ...comments.filter(c => c.authorId === user.id).map(c => {
      const commentPost = posts.find(p => p.id === c.postId);
      return {
        id: c.id,
        type: 'commented',
        title: 'Commented on a discussion',
        detail: commentPost?.title || 'Unknown Post',
        date: c.createdAt,
        link: `/post/${c.postId}#comments`,
        excerpt: c.content as string | undefined,
      };
    })
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // User Comments Builder
  const userComments = comments
    .filter((c) => c.authorId === user.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <PageWrapper>
      {/* Back Button */}
      <div className="mb-6">
        <Link
          to="/feed"
          className="focus-ring inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors py-1.5 select-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to feed
        </Link>
      </div>

      {/* Creator Info Card */}
      <ProfileHeader 
        user={user} 
        postsCount={userPosts.length} 
        onEditProfile={() => setIsEditOpen(true)}
      />

      {/* Main Two-Column Profile Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full mt-2">
        {/* ========================================================================= */}
        {/* LEFT COLUMN: Sidebar (About, Stats, Topics, Social Proof) */}
        {/* ========================================================================= */}
        <aside className="lg:col-span-4 space-y-6">
          {/* About Card */}
          <div className="bg-card border border-border/80 rounded-2xl p-5 shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3 font-ui">
              About
            </h3>
            <p className="text-xs md:text-sm text-foreground/90 leading-relaxed font-body mb-4 text-left">
              {user.bio || "No bio added yet."}
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
              <Calendar className="w-3.5 h-3.5 text-muted-foreground/80" />
              <span>{getJoinedDate(user.id)}</span>
            </div>
            
            {/* Mock Social Links */}
            <div className="space-y-2.5 mt-4 pt-4 border-t border-border/40 text-xs font-semibold text-muted-foreground">
              <a href={`https://twitter.com/${user.username}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-foreground transition-colors select-none">
                <svg className="w-3.5 h-3.5 text-muted-foreground/75" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
                <span>@{user.username}</span>
              </a>
              <a href={`https://github.com/${user.username}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-foreground transition-colors select-none">
                <svg className="w-3.5 h-3.5 text-muted-foreground/75" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>github.com/{user.username}</span>
              </a>
              <a href={`https://${user.username}.dev`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-foreground transition-colors select-none">
                <Globe className="w-3.5 h-3.5 text-muted-foreground/75" />
                <span>{user.username}.dev</span>
              </a>
            </div>
          </div>

          {/* Stats Card */}
          <div className="bg-card border border-border/80 rounded-2xl p-5 shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-4 font-ui">
              Stats
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center select-none">
              <div className="p-3 bg-secondary/35 border border-border/40 rounded-xl">
                <p className="text-xl font-extrabold text-foreground tracking-tight font-heading leading-none mb-1">
                  {userPosts.length}
                </p>
                <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-wider">Posts</p>
              </div>
              <div className="p-3 bg-secondary/35 border border-border/40 rounded-xl">
                <p className="text-xl font-extrabold text-foreground tracking-tight font-heading leading-none mb-1">
                  {userCommentsCount}
                </p>
                <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-wider">Comments</p>
              </div>
              <div className="p-3 bg-secondary/35 border border-border/40 rounded-xl">
                <p className="text-xl font-extrabold text-foreground tracking-tight font-heading leading-none mb-1">
                  {totalLikesReceived}
                </p>
                <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-wider">Likes</p>
              </div>
            </div>
          </div>

          {/* Topics Card */}
          <div className="bg-card border border-border/80 rounded-2xl p-5 shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3 font-ui">
              Topics
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {displayTopics.map((tag) => (
                <button
                  key={tag}
                  onClick={() => navigate(`/feed?tag=${encodeURIComponent(tag)}`)}
                  className="focus-ring inline-flex items-center px-2.5 py-1 rounded-lg bg-secondary text-foreground hover:bg-secondary/80 border border-border/60 text-xs font-semibold cursor-pointer transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: Profile Content (Tabs & Feeds) */}
        {/* ========================================================================= */}
        <main className="lg:col-span-8">
          <Tabs defaultValue="posts" variant="linear">
            <TabsList className="mb-4">
              <TabsTrigger value="posts">
                Discussions
              </TabsTrigger>
              <TabsTrigger value="activity">
                Activity
              </TabsTrigger>
              <TabsTrigger value="liked">
                Liked
              </TabsTrigger>
              <TabsTrigger value="comments">
                Comments
              </TabsTrigger>
            </TabsList>

            {/* Discussions Tab Content */}
            <TabsContent value="posts" className="focus:outline-none">
              {userPosts.length > 0 ? (
                <div className="divide-y divide-border/30">
                  {userPosts.map((post) => (
                    <DiscussionRow
                      key={post.id}
                      post={post}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState 
                  type="profile" 
                  title="No posts published"
                  description="This user hasn't started any discussions on Campfire yet."
                />
              )}
            </TabsContent>

            {/* Activity Tab Content */}
            <TabsContent value="activity" className="focus:outline-none">
              {activityItems.length > 0 ? (
                <div className="relative pl-6 border-l border-border/60 space-y-6 py-4 ml-3 my-2">
                  {activityItems.map((item) => {
                    let Icon = FileText;
                    let iconColor = "text-emerald-500 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900/30";
                    if (item.type === 'liked') {
                      Icon = Heart;
                      iconColor = "text-rose-500 bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:border-rose-900/30";
                    } else if (item.type === 'commented') {
                      Icon = MessageSquare;
                      iconColor = "text-blue-500 bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-900/30";
                    }

                    return (
                      <div key={item.id} className="relative group select-none">
                        {/* Timeline Dot */}
                        <div className={`absolute -left-[35px] top-0 flex h-7 w-7 items-center justify-center rounded-full border shadow-sm ${iconColor}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>

                        {/* Content */}
                        <div className="space-y-1 text-left">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-wider font-ui">
                            <span>{item.title}</span>
                            <span>•</span>
                            <span>{formatDate(item.date)}</span>
                          </div>
                          <Link to={item.link} className="block text-sm font-bold text-foreground hover:text-primary transition-colors leading-snug font-heading">
                            {item.detail}
                          </Link>
                          {item.excerpt && (
                            <p className="text-xs text-muted-foreground/90 leading-relaxed font-body line-clamp-2 pt-0.5">
                              "{item.excerpt}"
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState 
                  type="profile" 
                  title="No recent activity"
                  description="This user hasn't performed any activities on Campfire yet."
                />
              )}
            </TabsContent>

            {/* Liked Tab Content */}
            <TabsContent value="liked" className="focus:outline-none">
              {likedPosts.length > 0 ? (
                <div className="divide-y divide-border/30">
                  {likedPosts.map((post) => {
                    const authorOfLiked = getPostAuthor(post.authorId);
                    if (!authorOfLiked) return null;
                    return (
                      <DiscussionRow
                        key={post.id}
                        post={post}
                      />
                    );
                  })}
                </div>
              ) : (
                <EmptyState 
                  type="profile" 
                  title="No liked discussions"
                  description="No activity showing. Double-click the heart button on posts to like them."
                />
              )}
            </TabsContent>

            {/* Comments Tab Content */}
            <TabsContent value="comments" className="focus:outline-none">
              {userComments.length > 0 ? (
                <div className="divide-y divide-border/30">
                  {userComments.map((comment) => {
                    const commentPost = posts.find((p) => p.id === comment.postId);
                    return (
                      <div key={comment.id} className="py-5 text-left">
                        <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wider mb-2 font-semibold font-ui">
                          <span>Commented on</span>
                          {commentPost && (
                            <Link to={`/post/${comment.postId}`} className="text-primary hover:underline font-bold normal-case">
                              {commentPost.title}
                            </Link>
                          )}
                          <span>•</span>
                          <span>{formatDate(comment.createdAt)}</span>
                        </div>
                        <p className="text-xs md:text-sm text-foreground/90 leading-relaxed font-body italic pl-3 border-l-2 border-border/80">
                          "{comment.content}"
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState 
                  type="profile" 
                  title="No comments"
                  description="This user hasn't posted any comments yet."
                />
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Edit Profile Modal */}
      <Dialog
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Profile"
      >
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label htmlFor="edit-name" className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 font-ui">
              Full Name
            </label>
            <Input
              id="edit-name"
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="e.g. David Kael"
              required
            />
          </div>

          <div>
            <label htmlFor="edit-role" className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 font-ui">
              Headline / Role
            </label>
            <Input
              id="edit-role"
              type="text"
              value={editRole}
              onChange={(e) => setEditRole(e.target.value)}
              placeholder="e.g. Founder, Campfire"
            />
          </div>

          <div>
            <label htmlFor="edit-bio" className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 font-ui">
              Biography
            </label>
            <Textarea
              id="edit-bio"
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              placeholder="Tell the community about yourself..."
              rows={4}
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsEditOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
            >
              Save Changes
            </Button>
          </div>
        </form>
      </Dialog>
    </PageWrapper>
  );
}

// Substack/Read.cv-style typography-driven wide discussion row component
function DiscussionRow({ post, onTagClick }: { post: Post; onTagClick?: (tag: string) => void }) {
  const navigate = useNavigate();
  const { isPostLiked, likePost, isPostBookmarked, toggleBookmarkPost } = usePosts();
  const { toast } = useToast();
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

  const handleRowClick = () => {
    navigate(`/post/${post.id}`);
  };

  return (
    <div 
      onClick={handleRowClick}
      className="group py-6 border-b border-border/45 hover:border-border/80 transition-colors cursor-pointer flex gap-6 justify-between select-none text-left"
    >
      <div className="flex-1 min-w-0">
        {/* Meta info */}
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5 font-semibold font-ui">
          {post.tags[0] && (
            <>
              <span className="text-primary hover:underline" onClick={(e) => {
                e.stopPropagation();
                if (onTagClick) onTagClick(post.tags[0]);
                else navigate(`/feed?tag=${encodeURIComponent(post.tags[0])}`);
              }}>
                #{post.tags[0]}
              </span>
              <span>•</span>
            </>
          )}
          <span>{formatDate(post.createdAt)}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg md:text-xl font-bold text-foreground font-heading leading-snug tracking-tight group-hover:text-primary transition-colors mb-2">
          {post.title}
        </h3>

        {/* Content Excerpt */}
        <p className="text-xs md:text-sm text-muted-foreground/95 leading-relaxed font-body line-clamp-2 mb-4">
          {post.content}
        </p>

        {/* Actions bar */}
        <div className="flex items-center justify-between font-ui pt-2">
          <div className="flex items-center gap-3">
            {/* Like Button */}
            <LikeButton
              isLiked={isPostLiked(post.id)}
              likesCount={post.likes}
              onLike={() => likePost(post.id)}
            />

            {/* Comments Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/post/${post.id}#comments`);
              }}
              className="focus-ring inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-150 cursor-pointer select-none"
            >
              <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" />
              <span>{post.comments}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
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
                  ? "bg-primary/5 border-primary/20 text-primary" 
                  : "border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
              aria-label={isBookmarked ? "Remove bookmark" : "Bookmark discussion"}
            >
              <svg className="w-3.5 h-3.5" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
              </svg>
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="focus-ring p-2 rounded-lg border border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-150 cursor-pointer"
              aria-label="Share discussion"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {post.imageUrl && (
        <div className="w-20 h-16 sm:w-28 sm:h-20 md:w-36 md:h-24 rounded-lg overflow-hidden border border-border/40 shrink-0 self-center">
          <ImageWithSkeleton
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-300"
          />
        </div>
      )}
    </div>
  );
}
