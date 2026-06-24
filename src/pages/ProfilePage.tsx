import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { usePosts } from '../hooks/usePosts';
import { useStore } from '../store/useStore';
import { trackEvent } from '../utils/analytics';
import { PageWrapper } from '../components/layout/PageWrapper';
import { ProfileHeader } from '../components/shared/ProfileHeader';
import { PostCard } from '../components/shared/PostCard';
import { EmptyState } from '../components/shared/EmptyState';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { users } = useAuth();
  const { posts, getPostAuthor } = usePosts();
  const likedPostsMap = useStore((state) => state.likedPosts);

  // Find user by username
  const user = users.find(
    (u) => u.username.toLowerCase() === username?.toLowerCase()
  );

  // Track profile views
  useEffect(() => {
    if (user) {
      trackEvent('profile_viewed', { userId: user.id, username: user.username });
    }
  }, [user?.id]);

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
      <ProfileHeader user={user} postsCount={userPosts.length} />

      {/* Discussions / Activity Tabs */}
      <Tabs defaultValue="posts">
        <TabsList className="mb-6">
          <TabsTrigger value="posts">
            Discussions ({userPosts.length})
          </TabsTrigger>
          <TabsTrigger value="liked">
            Liked ({likedPosts.length})
          </TabsTrigger>
        </TabsList>

        {/* Discussions Tab Content */}
        <TabsContent value="posts">
          {userPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  author={user}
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

        {/* Liked Activity Tab Content */}
        <TabsContent value="liked">
          {likedPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {likedPosts.map((post) => {
                const authorOfLiked = getPostAuthor(post.authorId);
                if (!authorOfLiked) return null;
                return (
                  <PostCard
                    key={post.id}
                    post={post}
                    author={authorOfLiked}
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
      </Tabs>
    </PageWrapper>
  );
}
