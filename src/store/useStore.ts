import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Post, Comment } from '../types';
import { seedUsers, seedPosts, seedComments } from '../data/seed';

interface StoreState {
  currentUser: User | null;
  users: User[];
  posts: Post[];
  comments: Comment[];
  following: string[]; // List of userIds followed by current user
  likedPosts: Record<string, boolean>; // Key: "userId_postId", Value: true/false
  bookmarkedPosts: Record<string, boolean>; // Key: "userId_postId", Value: true/false
  
  // Actions
  login: (usernameOrEmail: string) => boolean;
  signUp: (name: string, username: string, role: string, bio: string) => void;
  logout: () => void;
  createPost: (title: string, content: string, tags: string[], imageUrl?: string) => void;
  likePost: (postId: string) => void;
  toggleBookmarkPost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  toggleFollowUser: (userId: string) => void;
  updateProfile: (userId: string, updates: Partial<User>) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      currentUser: seedUsers[3], // Seeded as David Kael initially (Founder, Campfire) to make UX instantly interactive
      users: seedUsers,
      posts: seedPosts,
      comments: seedComments,
      following: ['user_1', 'user_2'], // Initial following
      likedPosts: {
        'user_4_post_1': true,
        'user_4_post_2': true,
      },
      bookmarkedPosts: {
        'user_4_post_1': true,
      },

      login: (usernameOrEmail) => {
        // Simple mock login: find user by username or email
        const cleanInput = usernameOrEmail.toLowerCase().trim().replace('@', '_');
        const user = seedUsers.find(
          (u) =>
            u.username.toLowerCase() === cleanInput ||
            u.username.toLowerCase() === usernameOrEmail.toLowerCase().split('@')[0]
        );
        if (user) {
          set({ currentUser: user });
          return true;
        }
        // If not found, create a temporary user based on name
        const username = usernameOrEmail.split('@')[0];
        const mockUser: User = {
          id: `user_${Date.now()}`,
          name: username.charAt(0).toUpperCase() + username.slice(1),
          username: username.toLowerCase().replace(/\s+/g, '_'),
          avatarUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80`,
          bio: 'Campfire community member. Excited to discuss design and engineering.',
          role: 'Software Engineer',
          followersCount: 0,
          followingCount: 0,
        };
        set((state) => ({
          users: [...state.users, mockUser],
          currentUser: mockUser,
        }));
        return true;
      },

      signUp: (name, username, role, bio) => {
        const newUser: User = {
          id: `user_${Date.now()}`,
          name,
          username: username.toLowerCase().replace(/\s+/g, '_'),
          avatarUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80`,
          bio,
          role,
          followersCount: 0,
          followingCount: 0,
        };
        set((state) => ({
          users: [...state.users, newUser],
          currentUser: newUser,
        }));
      },

      logout: () => {
        set({ currentUser: null, following: [] });
      },

      createPost: (title, content, tags, imageUrl) => {
        set((state) => {
          if (!state.currentUser) return state;
          const newPost: Post = {
            id: `post_${Date.now()}`,
            title,
            content,
            imageUrl: imageUrl || undefined,
            authorId: state.currentUser.id,
            tags: tags.map(t => t.trim().toLowerCase()).filter(Boolean),
            likes: 0,
            comments: 0,
            createdAt: new Date().toISOString(),
            viewsCount: 0,
          };
          return {
            posts: [newPost, ...state.posts],
          };
        });
      },

      likePost: (postId) => {
        set((state) => {
          if (!state.currentUser) return state;
          const userId = state.currentUser.id;
          const likeKey = `${userId}_${postId}`;
          const isLiked = !!state.likedPosts[likeKey];
          
          const updatedLikedPosts = { ...state.likedPosts, [likeKey]: !isLiked };
          const updatedPosts = state.posts.map((post) => {
            if (post.id === postId) {
              return {
                ...post,
                likes: isLiked ? Math.max(0, post.likes - 1) : post.likes + 1,
              };
            }
            return post;
          });

          return {
            likedPosts: updatedLikedPosts,
            posts: updatedPosts,
          };
        });
      },

      addComment: (postId, content) => {
        set((state) => {
          if (!state.currentUser) return state;
          const newComment: Comment = {
            id: `comment_${Date.now()}`,
            postId,
            authorId: state.currentUser.id,
            content,
            createdAt: new Date().toISOString(),
          };

          const updatedPosts = state.posts.map((post) => {
            if (post.id === postId) {
              return {
                ...post,
                comments: post.comments + 1,
              };
            }
            return post;
          });

          return {
            comments: [...state.comments, newComment],
            posts: updatedPosts,
          };
        });
      },

      toggleFollowUser: (userId) => {
        set((state) => {
          if (!state.currentUser || state.currentUser.id === userId) return state;
          const isFollowing = state.following.includes(userId);
          const updatedFollowing = isFollowing
            ? state.following.filter((id) => id !== userId)
            : [...state.following, userId];

          // Increment/decrement target user's followers count
          const updatedUsers = state.users.map((user) => {
            if (user.id === userId) {
              return {
                ...user,
                followersCount: isFollowing
                  ? Math.max(0, user.followersCount - 1)
                  : user.followersCount + 1,
              };
            }
            return user;
          });

          return {
            following: updatedFollowing,
            users: updatedUsers,
          };
        });
      },

      toggleBookmarkPost: (postId) => {
        set((state) => {
          if (!state.currentUser) return state;
          const userId = state.currentUser.id;
          const bookmarkKey = `${userId}_${postId}`;
          const isBookmarked = !!state.bookmarkedPosts?.[bookmarkKey];

          const updatedBookmarkedPosts = {
            ...(state.bookmarkedPosts || {}),
            [bookmarkKey]: !isBookmarked,
          };

          return {
            bookmarkedPosts: updatedBookmarkedPosts,
          };
        });
      },

      updateProfile: (userId, updates) => {
        set((state) => {
          const updatedUsers = state.users.map((u) =>
            u.id === userId ? { ...u, ...updates } : u
          );
          const updatedCurrentUser =
            state.currentUser?.id === userId
              ? { ...state.currentUser, ...updates }
              : state.currentUser;
          return {
            users: updatedUsers,
            currentUser: updatedCurrentUser,
          };
        });
      },
    }),
    {
      name: 'campfire-state-store', // localStorage key
    }
  )
);
