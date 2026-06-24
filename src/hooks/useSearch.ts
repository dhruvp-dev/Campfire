import { useState, useMemo, useEffect } from 'react';
import { usePosts } from './usePosts';
import { useDebounce } from './useDebounce';
import { trackEvent } from '../utils/analytics';
import { normalizeTag } from '../utils';

export function useSearch() {
  const { posts, getPostAuthor } = usePosts();
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'latest' | 'likes' | 'comments'>('latest');

  const debouncedQuery = useDebounce(query, 300);

  // Track search events when query stabilizes
  useEffect(() => {
    if (debouncedQuery.trim()) {
      trackEvent('search_performed', { query: debouncedQuery, selectedTag, sortBy });
    }
  }, [debouncedQuery, selectedTag, sortBy]);

  const filteredPosts = useMemo(() => {
    let result = [...posts];

    // Filter by text search
    if (debouncedQuery.trim()) {
      const q = debouncedQuery.toLowerCase().trim();
      result = result.filter((post) => {
        const author = getPostAuthor(post.authorId);
        return (
          post.title.toLowerCase().includes(q) ||
          post.content.toLowerCase().includes(q) ||
          post.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          (author && author.name.toLowerCase().includes(q))
        );
      });
    }

    // Filter by tag selection
    if (selectedTag) {
      const normalizedSelected = normalizeTag(selectedTag);
      result = result.filter((post) =>
        post.tags.some((tag) => normalizeTag(tag) === normalizedSelected)
      );
    }


    // Sort posts
    if (sortBy === 'latest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'likes') {
      result.sort((a, b) => b.likes - a.likes);
    } else if (sortBy === 'comments') {
      result.sort((a, b) => b.comments - a.comments);
    }

    return result;
  }, [posts, debouncedQuery, selectedTag, sortBy, getPostAuthor]);

  return {
    query,
    setQuery,
    selectedTag,
    setSelectedTag,
    sortBy,
    setSortBy,
    filteredPosts,
  };
}
