import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, FileText, User as UserIcon, Hash, Command } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../utils';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchItem {
  id: string;
  type: 'discussion' | 'contributor' | 'topic';
  title: string;
  subtitle?: string;
  url: string;
}

const popularTopics = [
  'React', 'TypeScript', 'Design Systems', 'AI', 'Product',
  'Vite', 'Next.js', 'Zustand', 'Performance', 'Engineering', 'Remote'
];

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const posts = useStore((state) => state.posts);
  const users = useStore((state) => state.users);

  // Global key listener for opening Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Reset query and selection index on open/close
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Compute filtered search items
  const items = useMemo<SearchItem[]>(() => {
    const searchItems: SearchItem[] = [];
    const q = query.toLowerCase().trim();

    // 1. Filter Topics
    const matchedTopics = popularTopics.filter(t => t.toLowerCase().includes(q));
    matchedTopics.forEach(topic => {
      searchItems.push({
        id: `topic-${topic.toLowerCase()}`,
        type: 'topic',
        title: topic,
        subtitle: 'Filter feed by topic',
        url: `/feed?tag=${encodeURIComponent(topic)}`
      });
    });

    // 2. Filter Contributors
    const matchedUsers = users.filter(
      u => u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q)
    );
    matchedUsers.forEach(user => {
      searchItems.push({
        id: `user-${user.id}`,
        type: 'contributor',
        title: user.name,
        subtitle: `@${user.username} • ${user.role}`,
        url: `/profile/${user.username}`
      });
    });

    // 3. Filter Discussions
    const matchedPosts = posts.filter(
      p => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q)
    );
    matchedPosts.forEach(post => {
      searchItems.push({
        id: `post-${post.id}`,
        type: 'discussion',
        title: post.title,
        subtitle: post.content.slice(0, 70) + '...',
        url: `/post/${post.id}`
      });
    });

    return searchItems.slice(0, 10); // Limit to 10 overall search results for premium feel
  }, [query, posts, users]);

  const handleSelectItem = useCallback((item: SearchItem) => {
    onClose();
    if (item.type === 'topic') {
      // Navigate and filter tag
      navigate(`/feed?topic=${item.title}`);
    } else {
      navigate(item.url);
    }
  }, [onClose, navigate]);

  // Handle arrow key and Enter navigation
  useEffect(() => {
    const handleNavigation = (e: KeyboardEvent) => {
      if (!isOpen || items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSelectItem(items[selectedIndex]);
      }
    };

    window.addEventListener('keydown', handleNavigation);
    return () => window.removeEventListener('keydown', handleNavigation);
  }, [isOpen, items, selectedIndex, handleSelectItem]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 md:px-0">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/35 backdrop-blur-[6px]"
          />

          {/* Palette container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.15, ease: [0, 0, 0.2, 1] }}
            className="relative w-full max-w-2xl rounded-xl border border-border bg-card shadow-2xl z-10 overflow-hidden flex flex-col font-ui"
          >
            {/* Search Input block */}
            <div className="flex items-center gap-3 border-b border-border/50 px-4 py-3.5">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search discussions, contributors, topics..."
                className="w-full text-sm text-foreground bg-transparent border-0 outline-none focus:ring-0 placeholder:text-muted-foreground/70"
                aria-label="Search community content"
              />
              <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground/80 bg-secondary/80 px-2 py-0.5 rounded-md border border-border/40 select-none uppercase shrink-0">
                ESC
              </div>
            </div>

            {/* Results body */}
            <div className="max-h-[360px] overflow-y-auto p-2 scrollbar-none">
              {items.length > 0 ? (
                <div className="space-y-1">
                  {items.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectItem(item)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={cn(
                          "w-full text-left flex items-center gap-3.5 px-3.5 py-2.5 rounded-lg border border-transparent transition-all select-none cursor-pointer focus:outline-none",
                          isSelected
                            ? "bg-secondary border-border/60 shadow-sm"
                            : "hover:bg-secondary/40"
                        )}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <div className={cn(
                          "w-7 h-7 rounded-md border flex items-center justify-center shrink-0",
                          isSelected ? "bg-card border-border" : "bg-secondary/40 border-border/40"
                        )}>
                          {item.type === 'topic' && <Hash className="w-3.5 h-3.5 text-muted-foreground" />}
                          {item.type === 'contributor' && <UserIcon className="w-3.5 h-3.5 text-muted-foreground" />}
                          {item.type === 'discussion' && <FileText className="w-3.5 h-3.5 text-muted-foreground" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-foreground truncate">{item.title}</p>
                          {item.subtitle && (
                            <p className="text-[10px] text-muted-foreground truncate leading-normal">{item.subtitle}</p>
                          )}
                        </div>
                        {isSelected && (
                          <span className="text-[10px] font-bold text-muted-foreground bg-card border border-border/80 px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">
                            Enter
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="text-xs font-semibold text-muted-foreground">No matches found for "{query}"</p>
                  <p className="text-[10px] text-muted-foreground/80 mt-1">Try searching for TypeScript, Sarah, or React</p>
                </div>
              )}
            </div>

            {/* Footer tips */}
            <div className="border-t border-border/40 px-4 py-2 bg-secondary/20 flex items-center justify-between text-[10px] text-muted-foreground select-none">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">↑↓ Navigation</span>
                <span className="flex items-center gap-1">↵ Select</span>
              </div>
              <div className="flex items-center gap-1">
                <Command className="w-2.5 h-2.5" />
                <span>K for search</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
