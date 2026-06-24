import { useStore } from '../store/useStore';
import { trackEvent } from '../utils/analytics';

export function usePosts() {
  const posts = useStore((state) => state.posts);
  const users = useStore((state) => state.users);
  const currentUser = useStore((state) => state.currentUser);
  const likedPosts = useStore((state) => state.likedPosts);
  const bookmarkedPosts = useStore((state) => state.bookmarkedPosts);
  const createPostAction = useStore((state) => state.createPost);
  const likePostAction = useStore((state) => state.likePost);
  const toggleBookmarkPostAction = useStore((state) => state.toggleBookmarkPost);

  const getPostAuthor = (authorId: string) => {
    return users.find((u) => u.id === authorId);
  };

  const createPost = (title: string, content: string, tags: string[], imageUrl?: string) => {
    trackEvent('create_post_clicked', { title, tags });
    createPostAction(title, content, tags, imageUrl);
  };

  const likePost = (postId: string) => {
    likePostAction(postId);
    const likeKey = currentUser ? `${currentUser.id}_${postId}` : '';
    const isCurrentlyLiked = !!likedPosts[likeKey];
    trackEvent('post_liked', {
      postId,
      userId: currentUser?.id,
      action: isCurrentlyLiked ? 'unlike' : 'like',
    });
  };

  const isPostLiked = (postId: string) => {
    if (!currentUser) return false;
    return !!likedPosts[`${currentUser.id}_${postId}`];
  };

  const isPostBookmarked = (postId: string) => {
    if (!currentUser) return false;
    return !!bookmarkedPosts?.[`${currentUser.id}_${postId}`];
  };

  const toggleBookmarkPost = (postId: string) => {
    toggleBookmarkPostAction(postId);
    const bookmarkKey = currentUser ? `${currentUser.id}_${postId}` : '';
    const isCurrentlyBookmarked = !!bookmarkedPosts?.[bookmarkKey];
    trackEvent('post_bookmarked', {
      postId,
      userId: currentUser?.id,
      action: isCurrentlyBookmarked ? 'unbookmark' : 'bookmark',
    });
  };

  const trackPostView = (postId: string) => {
    trackEvent('post_viewed', { postId, userId: currentUser?.id });
  };

  return {
    posts,
    getPostAuthor,
    createPost,
    likePost,
    isPostLiked,
    isPostBookmarked,
    toggleBookmarkPost,
    trackPostView,
  };
}
