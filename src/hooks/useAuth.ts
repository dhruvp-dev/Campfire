import { useStore } from '../store/useStore';
import { trackEvent } from '../utils/analytics';

export function useAuth() {
  const currentUser = useStore((state) => state.currentUser);
  const users = useStore((state) => state.users);
  const following = useStore((state) => state.following);
  const loginAction = useStore((state) => state.login);
  const signUpAction = useStore((state) => state.signUp);
  const logoutAction = useStore((state) => state.logout);
  const toggleFollowUser = useStore((state) => state.toggleFollowUser);
  const updateProfileAction = useStore((state) => state.updateProfile);

  const login = (usernameOrEmail: string) => {
    const success = loginAction(usernameOrEmail);
    if (success) {
      trackEvent('login_completed', { usernameOrEmail });
    }
    return success;
  };

  const signUp = (name: string, username: string, role: string, bio: string) => {
    signUpAction(name, username, role, bio);
    trackEvent('signup_completed', { name, username, role });
  };

  const logout = () => {
    if (currentUser) {
      trackEvent('logout_completed', { userId: currentUser.id });
    }
    logoutAction();
  };

  const followCreator = (userId: string) => {
    toggleFollowUser(userId);
    const currentlyFollowing = following.includes(userId);
    trackEvent(currentlyFollowing ? 'user_unfollowed' : 'user_followed', {
      followerId: currentUser?.id,
      followedId: userId,
    });
  };

  const isFollowing = (userId: string) => following.includes(userId);

  const updateProfile = (name: string, role: string, bio: string, avatarUrl?: string) => {
    if (!currentUser) return;
    updateProfileAction(currentUser.id, { name, role, bio, avatarUrl });
    trackEvent('profile_updated', { userId: currentUser.id, name, role });
  };

  return {
    currentUser,
    users,
    following,
    login,
    signUp,
    logout,
    followCreator,
    isFollowing,
    updateProfile,
  };
}
