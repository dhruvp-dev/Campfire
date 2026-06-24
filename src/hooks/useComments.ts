import { useStore } from '../store/useStore';
import { trackEvent } from '../utils/analytics';

export function useComments(postId: string) {
  const comments = useStore((state) => state.comments);
  const users = useStore((state) => state.users);
  const currentUser = useStore((state) => state.currentUser);
  const addCommentAction = useStore((state) => state.addComment);

  const postComments = comments
    .filter((c) => c.postId === postId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  const getCommentAuthor = (authorId: string) => {
    return users.find((u) => u.id === authorId);
  };

  const addComment = (content: string) => {
    addCommentAction(postId, content);
    trackEvent('comment_added', {
      postId,
      userId: currentUser?.id,
      contentLength: content.length,
    });
  };

  return {
    comments: postComments,
    getCommentAuthor,
    addComment,
    currentUser,
  };
}
