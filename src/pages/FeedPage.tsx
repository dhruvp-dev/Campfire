import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  X, 
  Compass, 
  TrendingUp, 
  FileText, 
  Users, 
  Bookmark, 
  Award,
  ArrowRight
} from 'lucide-react';
import { useSearch } from '../hooks/useSearch';
import { useAuth } from '../hooks/useAuth';
import { usePosts } from '../hooks/usePosts';
import { PageWrapper } from '../components/layout/PageWrapper';
import { PostCard } from '../components/shared/PostCard';
import { TagBadge } from '../components/shared/TagBadge';
import { EmptyState } from '../components/shared/EmptyState';
import { FeedSkeleton } from '../components/shared/FeedSkeleton';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Dialog } from '../components/ui/Dialog';
import { useToast } from '../components/ui/Toast';
import { useStore } from '../store/useStore';
import { Avatar } from '../components/ui/Avatar';
import { ImageWithSkeleton } from '../components/shared/ImageWithSkeleton';
import { cn, normalizeTag } from '../utils';
import { useDocumentTitle } from '../hooks/useDocumentTitle';


const PRESET_IMAGES = [
  { label: 'Technology', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'Coding', url: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'Product Design', url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'Startup Office', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'Creator Desk', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'AI & Data', url: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&h=450&q=80' }
];

export default function FeedPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { currentUser } = useAuth();
  const { createPost, getPostAuthor, isPostBookmarked } = usePosts();
  const { toast } = useToast();
  
  // Zustand States
  const allPosts = useStore((state) => state.posts);
  const users = useStore((state) => state.users);
  const comments = useStore((state) => state.comments);
  const toggleFollowUser = useStore((state) => state.toggleFollowUser);
  const followingList = useStore((state) => state.following);

  // Tab State (url bound)
  const activeTab = searchParams.get('tab') || 'discussions';
  const newPostParam = searchParams.get('new');
  const topicParam = searchParams.get('topic') || searchParams.get('tag');

  const {
    query,
    setQuery,
    selectedTag,
    setSelectedTag,
    filteredPosts
  } = useSearch();

  // Dynamic Page Title
  const pageTitle = useMemo(() => {
    let titleStr = 'Campfire | Discussions';
    if (activeTab === 'trending') {
      titleStr = 'Campfire | Trending Discussions';
    } else if (activeTab === 'contributors') {
      titleStr = 'Campfire | Community Builders';
    } else if (activeTab === 'bookmarks') {
      titleStr = 'Campfire | Saved Discussions';
    } else if (activeTab === 'explore') {
      titleStr = 'Campfire | Explore';
    }

    if (selectedTag) {
      const formattedTag = selectedTag.charAt(0).toUpperCase() + selectedTag.slice(1);
      titleStr += ` - #${formattedTag}`;
    } else if (query) {
      titleStr += ` - Search: "${query}"`;
    }

    return titleStr;
  }, [activeTab, selectedTag, query]);

  useDocumentTitle(pageTitle);

  const [isLoading, setIsLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [contributorSearch, setContributorSearch] = useState('');

  // Form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Simulate loading spinner for premium demo
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [activeTab]);

  // Handle topic url sync
  useEffect(() => {
    if (topicParam) {
      setSelectedTag(normalizeTag(topicParam));
      // clear param
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('topic');
      newParams.delete('tag');
      setSearchParams(newParams);
    }
  }, [topicParam, setSelectedTag, searchParams, setSearchParams]);


  // Handle URL new discussion sync
  useEffect(() => {
    if (newPostParam === 'true') {
      setIsCreateOpen(true);
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('new');
      setSearchParams(newParams);
    }
  }, [newPostParam, searchParams, setSearchParams]);

  const popularTags = [
    'React', 'TypeScript', 'Design Systems', 'AI', 'Product',
    'Vite', 'Next.js', 'Zustand', 'Performance', 'Engineering', 'Remote'
  ];

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast('Title and body content are required', 'error');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const imageUrl = customImageUrl.trim() || selectedImage;

    createPost(title, content, tags, imageUrl);
    toast('Discussion published successfully!', 'success');
    
    // Reset form
    setTitle('');
    setContent('');
    setTagsInput('');
    setSelectedImage('');
    setCustomImageUrl('');
    setIsCreateOpen(false);
  };

  const handleClearFilters = () => {
    setQuery('');
    setSelectedTag(null);
  };

  // 1. Featured Discussion Post selection (top liked post that has an image)
  const featuredPost = useMemo(() => {
    const postsWithImages = allPosts.filter(p => p.imageUrl);
    if (postsWithImages.length > 0) {
      return postsWithImages.sort((a, b) => b.likes - a.likes)[0];
    }
    return allPosts.sort((a, b) => b.likes - a.likes)[0];
  }, [allPosts]);

  // 2. Trending Discussions (top 3 liked posts excluding featured)
  const trendingDiscussions = useMemo(() => {
    return allPosts
      .filter(p => p.id !== featuredPost?.id)
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 3);
  }, [allPosts, featuredPost]);

  // 3. Recently Active Members (users who commented recently)
  const recentlyActiveMembers = useMemo(() => {
    const recentCommenters = comments
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .map(c => c.authorId);
    
    // Unique list
    const uniqueIds = Array.from(new Set(recentCommenters)).slice(0, 5);
    return users.filter(u => uniqueIds.includes(u.id));
  }, [comments, users]);

  // 4. Suggested Contributors list (top users to follow, excluding current user)
  const suggestedContributors = useMemo(() => {
    return users
      .filter(u => u.id !== currentUser?.id)
      .sort((a, b) => b.followersCount - a.followersCount)
      .slice(0, 4);
  }, [users, currentUser]);

  // Render Left Navigation List
  const navItems = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'discussions', label: 'Discussions', icon: FileText },
    { id: 'contributors', label: 'Contributors', icon: Users },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
  ];

  // Filter contributors based on search input
  const filteredContributors = useMemo(() => {
    if (!contributorSearch.trim()) return users;
    const q = contributorSearch.toLowerCase().trim();
    return users.filter(
      u => u.name.toLowerCase().includes(q) || 
           u.username.toLowerCase().includes(q) || 
           u.role.toLowerCase().includes(q) ||
           u.bio.toLowerCase().includes(q)
    );
  }, [users, contributorSearch]);

  // Filter posts based on active Tab selection
  const tabPosts = useMemo(() => {
    let result = [...filteredPosts];
    
    if (activeTab === 'trending') {
      result.sort((a, b) => b.likes - a.likes);
    } else if (activeTab === 'bookmarks') {
      if (!currentUser) return [];
      result = result.filter(p => isPostBookmarked(p.id));
    }
    
    return result;
  }, [filteredPosts, activeTab, currentUser, isPostBookmarked]);

  return (
    <PageWrapper>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-[1400px] w-full mx-auto font-ui">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN: Sticky Navigation, Popular Topics, Platform Stats */}
        {/* ========================================================================= */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6 select-none order-2 lg:order-1">
          
          {/* Main Navigation Widget */}
          <div className="bg-card border border-border/80 rounded-xl p-3 space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSearchParams({ tab: item.id })}
                  className={cn(
                    "w-full text-left flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-lg transition-all focus-ring cursor-pointer",
                    isActive 
                      ? "bg-secondary text-foreground font-bold shadow-sm" 
                      : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
                  )}
                >
                  <Icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground")} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Popular Topics Widget */}
          <div className="bg-card border border-border/80 rounded-xl p-4">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3">
              Popular Topics
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {popularTags.map((tag) => {
                const isSelected = selectedTag !== null && normalizeTag(selectedTag) === normalizeTag(tag);
                return (
                  <TagBadge
                    key={tag}
                    tag={tag}
                    active={isSelected}
                    onClick={() => {
                      // Switch to feed context
                      if (activeTab !== 'discussions' && activeTab !== 'explore') {
                        setSearchParams({ tab: 'discussions' });
                      }
                      if (isSelected) {
                        setSelectedTag(null);
                      } else {
                        setSelectedTag(normalizeTag(tag));
                      }
                    }}
                  />
                );
              })}
            </div>
            {(selectedTag || query) && (
              <button
                onClick={handleClearFilters}
                className="text-[10px] font-bold text-primary hover:text-primary/80 transition-colors mt-4 flex items-center gap-1 cursor-pointer"
              >
                Clear all filters <X className="w-2.5 h-2.5" />
              </button>
            )}
          </div>

          {/* Community Stats Widget */}
          <div className="bg-card border border-border/80 rounded-xl p-4 space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
              Community Statistics
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-secondary/35 border border-border/40 rounded-lg">
                <p className="text-sm font-bold text-foreground tracking-tight font-heading">{users.length}</p>
                <p className="text-[8px] font-bold text-muted-foreground uppercase">Members</p>
              </div>
              <div className="p-2 bg-secondary/35 border border-border/40 rounded-lg">
                <p className="text-sm font-bold text-foreground tracking-tight font-heading">{allPosts.length}</p>
                <p className="text-[8px] font-bold text-muted-foreground uppercase">Posts</p>
              </div>
              <div className="p-2 bg-secondary/35 border border-border/40 rounded-lg">
                <p className="text-sm font-bold text-foreground tracking-tight font-heading">
                  {users.filter(u => allPosts.some(p => p.authorId === u.id)).length}
                </p>
                <p className="text-[8px] font-bold text-muted-foreground uppercase">Builders</p>
              </div>
            </div>
          </div>

        </aside>

        {/* ========================================================================= */}
        {/* CENTER COLUMN: Hero, Editorial featured, Lists, Feeds */}
        {/* ========================================================================= */}
        <main className="lg:col-span-6 space-y-8 order-1 lg:order-2">
          
          {/* 1. Hero Section (rendered only for main tabs) */}
          {(activeTab === 'discussions' || activeTab === 'explore' || activeTab === 'trending') && !query && !selectedTag && (
            <div className="py-8 md:py-10 border-b border-border/40 space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight font-heading leading-[1.08]">
                Thoughtful discussions for people building software.
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed font-body">
                Discover ideas, share insights, build better products. Connect with engineers, designers, founders, and product builders around engineering details.
              </p>
              
              <div className="flex items-center gap-3 pt-2">
                {currentUser ? (
                  <Button 
                    size="sm" 
                    onClick={() => setIsCreateOpen(true)}
                  >
                    <Plus className="w-3.5 h-3.5 mr-1.5" />
                    New Discussion
                  </Button>
                ) : (
                  <Link to="/signin">
                    <Button size="sm">Get Started</Button>
                  </Link>
                )}
                <button
                  onClick={() => {
                    const el = document.getElementById('topics-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-border bg-transparent text-foreground hover:bg-secondary transition-all cursor-pointer"
                >
                  Browse Topics
                </button>
              </div>
            </div>
          )}

          {/* Search/Tag filter indicator bar */}
          {(query || selectedTag) && (
            <div className="flex items-center justify-between p-4 bg-secondary/35 border border-border/60 rounded-xl">
              <div className="text-xs text-muted-foreground">
                Showing discussions matching: {query && <span className="font-bold text-foreground">"{query}"</span>}
                {query && selectedTag && " and "}
                {selectedTag && <span className="font-bold text-foreground">#{selectedTag}</span>}
              </div>
              <button
                onClick={handleClearFilters}
                className="text-xs font-bold text-primary hover:text-primary/95 flex items-center gap-1 cursor-pointer"
              >
                Clear Filters <X className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* View Tab Body Renders */}
          {isLoading ? (
            <FeedSkeleton />
          ) : activeTab === 'contributors' ? (
            
            // ==========================================
            // CONTRIBUTORS TAB VIEW
            // ==========================================
            <div className="space-y-6">
              <div className="border-b border-border/40 pb-4">
                <h2 className="text-xl font-bold tracking-tight font-heading text-foreground">Community Builders</h2>
                <p className="text-xs text-muted-foreground mt-1">Connect with designers, writers, and engineers crafting the future of software.</p>
              </div>

              {/* Contributor Search Input */}
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="w-3.5 h-3.5 text-muted-foreground/60" />
                </span>
                <Input
                  type="text"
                  placeholder="Search community builders..."
                  value={contributorSearch}
                  onChange={(e) => setContributorSearch(e.target.value)}
                  className="pl-9"
                />
                {contributorSearch && (
                  <button
                    onClick={() => setContributorSearch('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {filteredContributors.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredContributors.map((builder) => {
                    const isFollowing = followingList.includes(builder.id);
                    return (
                      <div 
                        key={builder.id}
                        onClick={() => navigate(`/profile/${builder.username}`)}
                        className="group border border-border/80 bg-card rounded-xl p-5 hover:border-foreground/20 hover:shadow-[0_2px_15px_rgba(0,0,0,0.01)] transition-all cursor-pointer flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          {/* Top Row: Avatar + Name + Follow Button */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <Avatar 
                                src={builder.avatarUrl} 
                                alt={builder.name} 
                                className="h-12 w-12 border border-border"
                              />
                              <div className="min-w-0">
                                <h4 className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                                  {builder.name}
                                </h4>
                                <p className="text-[10px] text-muted-foreground truncate">@{builder.username}</p>
                              </div>
                            </div>

                            {currentUser && currentUser.id !== builder.id && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFollowUser(builder.id);
                                  toast(isFollowing ? `Unfollowed ${builder.name}` : `Followed ${builder.name}`, 'success');
                                }}
                                className={cn(
                                  "focus-ring text-[10px] font-bold px-2.5 py-1 rounded-md border transition-all cursor-pointer",
                                  isFollowing
                                    ? "bg-secondary border-border text-muted-foreground hover:bg-muted"
                                    : "bg-primary border-transparent text-primary-foreground hover:bg-primary/95"
                                )}
                              >
                                {isFollowing ? 'Following' : 'Follow'}
                              </button>
                            )}
                          </div>

                          {/* Profile Headline & Bio */}
                          <div className="space-y-1 font-body">
                            <p className="text-[10px] font-bold text-foreground/80">{builder.role}</p>
                            <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
                              {builder.bio}
                            </p>
                          </div>
                        </div>

                        {/* Followers Stat & Recent Activity */}
                        <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-[9px] text-muted-foreground font-medium">
                          <span>{builder.followersCount} Followers</span>
                          <span className="flex items-center gap-0.5 hover:text-primary transition-colors">
                            View Profile <ArrowRight className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState 
                  type="search"
                  title="No contributors available"
                  description="We couldn't find any community members matching your search query."
                  actionText="Clear Search"
                  onAction={() => setContributorSearch('')}
                />
              )}
            </div>

          ) : activeTab === 'bookmarks' ? (

            // ==========================================
            // BOOKMARKS TAB VIEW
            // ==========================================
            <div className="space-y-6">
              <div className="border-b border-border/40 pb-4">
                <h2 className="text-xl font-bold tracking-tight font-heading text-foreground">Bookmarked Discussions</h2>
                <p className="text-xs text-muted-foreground mt-1">Your private reading list. Saved technical brainstorms, updates, and templates.</p>
              </div>

              {tabPosts.length > 0 ? (
                <div className="space-y-4">
                  {tabPosts.map((post) => {
                    const author = getPostAuthor(post.authorId);
                    if (!author) return null;
                    return (
                      <PostCard
                        key={post.id}
                        post={post}
                        author={author}
                        onTagClick={(tag) => setSelectedTag(tag)}
                      />
                    );
                  })}
                </div>
              ) : (
                <EmptyState 
                  type="search"
                  title="No bookmarked discussions"
                  description="Save discussions you want to revisit later. Click the bookmark icon at the bottom of any discussion card."
                  actionText="Browse Discussions"
                  onAction={() => setSearchParams({ tab: 'discussions' })}
                />
              )}
            </div>

          ) : (

            // ==========================================
            // MAIN FEED VIEW (Discussions/Explore/Trending)
            // ==========================================
            <div className="space-y-8">
              
              {/* 2. Featured Discussion (Render only on main page feed and when not searching) */}
              {!query && !selectedTag && featuredPost && (activeTab === 'discussions' || activeTab === 'explore') && (
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 select-none">
                    Featured Discussion
                  </h3>
                  
                  {/* magazine style block */}
                  <div 
                    onClick={() => navigate(`/post/${featuredPost.id}`)}
                    className="group relative flex flex-col md:flex-row rounded-xl border border-border/80 bg-card overflow-hidden hover:border-foreground/20 hover:shadow-[0_4px_25px_rgba(0,0,0,0.02)] transition-all duration-300 cursor-pointer select-none"
                  >
                    <div className="md:w-[45%] p-6 md:p-8 flex flex-col justify-between">
                      <div>
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary text-[9px] font-extrabold tracking-wider uppercase mb-4">
                          <Award className="w-2.5 h-2.5 text-primary" />
                          Featured Article
                        </div>
                        
                        <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight font-heading group-hover:text-primary transition-colors leading-snug mb-3">
                          {featuredPost.title}
                        </h2>
                        
                        <p className="text-xs text-muted-foreground/90 leading-relaxed font-body line-clamp-4 mb-4">
                          {featuredPost.content}
                        </p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between">
                        {getPostAuthor(featuredPost.authorId) && (
                          <div className="flex items-center gap-2">
                            <Avatar 
                              src={getPostAuthor(featuredPost.authorId)!.avatarUrl} 
                              alt={getPostAuthor(featuredPost.authorId)!.name}
                              className="h-7 w-7 border border-border/60"
                              fallback={getPostAuthor(featuredPost.authorId)!.name.slice(0, 2)}
                            />
                            <div className="font-ui text-left">
                              <p className="text-[10px] font-bold text-foreground leading-none">
                                {getPostAuthor(featuredPost.authorId)!.name}
                              </p>
                              <p className="text-[9px] text-muted-foreground/80 leading-none mt-0.5">
                                @{getPostAuthor(featuredPost.authorId)!.username}
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-ui">
                          <span>{featuredPost.likes} Likes</span>
                          <span>{featuredPost.comments} Comments</span>
                        </div>
                      </div>
                    </div>

                    {featuredPost.imageUrl && (
                      <div className="md:w-[55%] relative aspect-video md:aspect-auto border-t md:border-t-0 md:border-l border-border/40 overflow-hidden min-h-[220px]">
                        <ImageWithSkeleton
                          src={featuredPost.imageUrl}
                          alt={featuredPost.title}
                          className="group-hover:scale-[1.015] duration-500 ease-out h-full w-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 3. Trending Discussions Horizontal module */}
              {!query && !selectedTag && trendingDiscussions.length > 0 && (activeTab === 'discussions' || activeTab === 'explore') && (
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 select-none">
                    Trending Discussions
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {trendingDiscussions.map((post) => {
                      const author = getPostAuthor(post.authorId);
                      return (
                        <div
                          key={post.id}
                          onClick={() => navigate(`/post/${post.id}`)}
                          className="group p-4 rounded-xl border border-border/60 bg-card hover:border-foreground/15 hover:shadow-[0_2px_12px_rgba(0,0,0,0.01)] transition-all cursor-pointer flex flex-col justify-between select-none"
                        >
                          <div>
                            <div className="flex items-center gap-1.5 mb-2">
                              {author && (
                                <Avatar 
                                  src={author.avatarUrl} 
                                  alt={author.name}
                                  className="h-4 w-4"
                                  fallback={author.name.slice(0, 2)}
                                />
                              )}
                              <span className="text-[9px] font-bold text-muted-foreground truncate font-ui">
                                {author?.name || 'Anonymous'}
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-foreground tracking-tight leading-snug font-heading group-hover:text-primary transition-colors line-clamp-2">
                              {post.title}
                            </h4>
                          </div>
                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/30 text-[9px] text-muted-foreground font-ui">
                            <span>{post.likes} Likes</span>
                            <span>{post.comments} Comments</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. Recent Discussions Feed */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border/40 pb-2 select-none" id="topics-section">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {activeTab === 'trending' ? 'Top-Liked Discussions' : 'Recent Discussions'}
                  </h3>
                  
                  <span className="text-[9px] text-muted-foreground/85 font-medium">
                    Showing {tabPosts.length} post{tabPosts.length !== 1 && 's'}
                  </span>
                </div>

                {tabPosts.length > 0 ? (
                  <div className="space-y-4">
                    {tabPosts.map((post) => {
                      const author = getPostAuthor(post.authorId);
                      if (!author) return null;
                      return (
                        <PostCard
                          key={post.id}
                          post={post}
                          author={author}
                          onTagClick={(tag) => setSelectedTag(tag)}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <EmptyState 
                    type={query || selectedTag ? 'search' : 'feed'} 
                    onAction={handleClearFilters}
                  />
                )}
              </div>

            </div>
          )}

        </main>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: Suggested Contributors, Popular/Recent Stack */}
        {/* ========================================================================= */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6 select-none order-3">
          
          {/* Suggested Contributors */}
          <div className="bg-card border border-border/80 rounded-xl p-4 space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
              Suggested Contributors
            </h3>
            <div className="space-y-3.5">
              {suggestedContributors.map((builder) => {
                const isFollowing = followingList.includes(builder.id);
                return (
                  <div 
                    key={builder.id} 
                    onClick={() => navigate(`/profile/${builder.username}`)}
                    className="group flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar 
                        src={builder.avatarUrl} 
                        alt={builder.name} 
                        className="h-7 w-7 border border-border"
                      />
                      <div className="min-w-0">
                        <h4 className="text-[11px] font-bold text-foreground group-hover:text-primary transition-colors truncate">
                          {builder.name}
                        </h4>
                        <p className="text-[9px] text-muted-foreground truncate">@{builder.username}</p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFollowUser(builder.id);
                        toast(isFollowing ? `Unfollowed ${builder.name}` : `Followed ${builder.name}`, 'success');
                      }}
                      className={cn(
                        "focus-ring text-[9px] font-extrabold px-2 py-0.5 rounded border transition-colors cursor-pointer select-none",
                        isFollowing
                          ? "bg-secondary border-border text-muted-foreground"
                          : "bg-primary border-transparent text-primary-foreground hover:bg-primary/95"
                      )}
                    >
                      {isFollowing ? 'Following' : 'Follow'}
                    </button>
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => setSearchParams({ tab: 'contributors' })}
              className="text-[9px] font-bold text-primary hover:text-primary/80 transition-colors w-full text-center block pt-2 border-t border-border/30 cursor-pointer"
            >
              See all builders
            </button>
          </div>

          {/* Trending Discussions List widget */}
          <div className="bg-card border border-border/80 rounded-xl p-4 space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
              Trending Discussions
            </h3>
            <div className="space-y-3.5">
              {allPosts.slice(0, 3).map((post) => (
                <Link
                  key={post.id}
                  to={`/post/${post.id}`}
                  className="group block space-y-0.5"
                >
                  <p className="text-[10px] font-medium text-muted-foreground group-hover:text-primary transition-colors truncate">
                    #{post.tags[0] || 'engineering'}
                  </p>
                  <h4 className="text-[11px] font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-[9px] text-muted-foreground/80">{post.likes} Likes • {post.comments} Comments</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Recently Active Members List */}
          <div className="bg-card border border-border/80 rounded-xl p-4 space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
              Recently Active Members
            </h3>
            <div className="flex items-center gap-1.5 flex-wrap">
              {recentlyActiveMembers.map((member) => (
                <Link
                  key={member.id}
                  to={`/profile/${member.username}`}
                  title={`${member.name} (@${member.username})`}
                  className="focus-ring rounded-full shrink-0"
                >
                  <Avatar 
                    src={member.avatarUrl} 
                    alt={member.name}
                    className="h-6 w-6 border border-border/70 hover:border-primary/65 transition-colors"
                  />
                </Link>
              ))}
            </div>
          </div>

        </aside>

      </div>

      {/* Create Discussion Modal Dialog */}
      <Dialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Publish New Discussion"
      >
        <form onSubmit={handleCreatePost} className="space-y-4">
          <div>
            <label htmlFor="post-title" className="block text-xs font-bold text-foreground mb-1">
              Title
            </label>
            <Input
              id="post-title"
              type="text"
              required
              placeholder="Give your discussion a clear heading..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="post-content" className="block text-xs font-bold text-foreground mb-1">
              Body Content
            </label>
            <Textarea
              id="post-content"
              required
              placeholder="What's on your mind? Share your engineering insights..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[140px]"
            />
          </div>

          <div>
            <label htmlFor="post-tags" className="block text-xs font-bold text-foreground mb-1">
              Tags (comma separated)
            </label>
            <Input
              id="post-tags"
              type="text"
              placeholder="react, design, performance"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
          </div>

          {/* Cover image selector presets */}
          <div>
            <label className="block text-xs font-bold text-foreground mb-1">
              Select Cover Image
            </label>
            <div className="grid grid-cols-3 gap-2 mb-2">
              {PRESET_IMAGES.map((img) => (
                <button
                  key={img.label}
                  type="button"
                  onClick={() => {
                    setSelectedImage(img.url);
                    setCustomImageUrl('');
                  }}
                  className={cn(
                    "relative aspect-video rounded-lg overflow-hidden border transition-all cursor-pointer",
                    selectedImage === img.url
                      ? "border-primary ring-2 ring-primary/20 scale-[1.03]"
                      : "border-border/60 hover:border-border"
                  )}
                >
                  <img src={img.url} alt={img.label} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-white tracking-tight">{img.label}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground">Or custom URL:</span>
              <Input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={customImageUrl}
                onChange={(e) => {
                  setCustomImageUrl(e.target.value);
                  setSelectedImage('');
                }}
                className="h-8 text-xs flex-1"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-border/40 pt-4 mt-6">
            <Button type="button" variant="ghost" size="sm" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Publish
            </Button>
          </div>
        </form>
      </Dialog>

    </PageWrapper>
  );
}
