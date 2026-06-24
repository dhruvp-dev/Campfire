import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffTime < 60000) {
    return 'Just now';
  }
  
  const diffMinutes = Math.floor(diffTime / 60000);
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }

  const diffHours = Math.floor(diffTime / 3600000);
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }

  if (diffDays === 1) {
    return 'Yesterday';
  }

  if (diffDays < 7) {
    return `${diffDays}d ago`;
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: now.getFullYear() !== date.getFullYear() ? 'numeric' : undefined,
  });
}

export function normalizeTag(tag: string): string {
  const t = tag.toLowerCase().trim().replace(/^#/, '');
  switch (t) {
    case 'design systems':
    case 'designsystems':
    case 'design-systems':
      return 'design';
    case 'developer experience':
    case 'developerexperience':
    case 'developer-experience':
      return 'dx';
    case 'remote':
    case 'remote work':
    case 'remotework':
    case 'remote-work':
      return 'remotework';
    case 'frontend':
      return 'engineering';
    default:
      return t;
  }
}

