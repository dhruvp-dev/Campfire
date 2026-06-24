import { useState, useEffect } from 'react';
import { Search, Plus, X } from 'lucide-react';
import { useSearch } from '../hooks/useSearch';
import { useAuth } from '../hooks/useAuth';
import { usePosts } from '../hooks/usePosts';
import { PageWrapper } from '../components/layout/PageWrapper';
import { PageHeader } from '../components/shared/PageHeader';
import { PostCard } from '../components/shared/PostCard';
import { TagBadge } from '../components/shared/TagBadge';
import { EmptyState } from '../components/shared/EmptyState';
import { FeedSkeleton } from '../components/shared/FeedSkeleton';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Dialog } from '../components/ui/Dialog';
import { Dropdown } from '../components/ui/DropdownMenu';
import { useToast } from '../components/ui/Toast';

const PRESET_IMAGES = [
  { label: 'Technology', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'Coding', url: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'Product Design', url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'Startup Office', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'Creator Desk', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&h=450&q=80' },
  { label: 'AI & Data', url: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&h=450&q=80' }
];

export default function FeedPage() {
  const { currentUser } = useAuth();
  const { createPost, getPostAuthor } = usePosts();
  const { toast } = useToast();
  
  const {
    query,
    setQuery,
    selectedTag,
    setSelectedTag,
    sortBy,
    setSortBy,
    filteredPosts
  } = useSearch();

  const [isLoading, setIsLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Simulate loading spinner for premium demo
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  const popularTags = [
    'React', 'TypeScript', 'Design', 'Startups', 'Vite', 'Next.js', 
    'Zustand', 'Performance', 'Engineering', 'Remote'
  ];

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast('Title and body content are required', 'error');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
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

  return (
    <PageWrapper>
      {/* Page Header */}
      <PageHeader 
        title="Discussions" 
        subtitle="Explore deep-dives, developer frameworks, and product updates."
      >
        {currentUser ? (
          <Button 
            size="sm" 
            onClick={() => setIsCreateOpen(true)}
            className="shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            New Discussion
          </Button>
        ) : (
          <span className="text-xs text-muted-foreground">Sign in to publish discussions</span>
        )}
      </PageHeader>

      {/* Filter Row (Search + Tags + Sort) */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
            </span>
            <Input
              type="text"
              placeholder="Search discussions, tags, creators..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 pr-8"
              aria-label="Search posts"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label="Clear search query"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <Dropdown
            value={sortBy}
            onChange={(val) => setSortBy(val)}
            label="Sort"
            options={[
              { value: 'latest', label: 'Latest' },
              { value: 'likes', label: 'Most Liked' },
              { value: 'comments', label: 'Most Discussed' }
            ]}
            ariaLabel="Sort discussions list"
            className="shrink-0"
          />
        </div>

        {/* Tag Filters list */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none" aria-label="Filter by tag">
          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mr-1.5 shrink-0 select-none">
            Filter:
          </span>
          <button
            onClick={() => setSelectedTag(null)}
            className={`focus-ring text-[11px] font-bold px-2 py-0.5 rounded-md border select-none transition-all cursor-pointer ${
              selectedTag === null
                ? 'bg-primary/10 border-primary text-primary shadow-sm shadow-primary/5'
                : 'bg-secondary/40 border-border/85 text-muted-foreground hover:text-foreground hover:bg-secondary'
            }`}
          >
            All Discussions
          </button>
          {popularTags.map((tag) => (
            <TagBadge
              key={tag}
              tag={tag}
              active={selectedTag?.toLowerCase() === tag.toLowerCase()}
              onClick={() => {
                if (selectedTag?.toLowerCase() === tag.toLowerCase()) {
                  setSelectedTag(null);
                } else {
                  setSelectedTag(tag);
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* Main List render section */}
      {isLoading ? (
        <FeedSkeleton />
      ) : filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => {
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
                  className={`relative aspect-video rounded-lg overflow-hidden border transition-all cursor-pointer ${
                    selectedImage === img.url
                      ? 'border-primary ring-2 ring-primary/20 scale-[1.03]'
                      : 'border-border/60 hover:border-border'
                  }`}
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
