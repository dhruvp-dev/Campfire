export interface User {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bio: string;
  role: string;
  followersCount: number;
  followingCount: number;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  authorId: string;
  tags: string[];
  likes: number;
  comments: number;
  createdAt: string;
  viewsCount: number;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface AnalyticsEvent {
  event: string;
  timestamp: string;
  properties?: Record<string, any>;
}
