import { useEffect } from 'react';

/**
 * Custom hook to dynamically update the document title.
 * Automatically restores the previous title on unmount.
 *
 * @param title - The title to display in the browser tab.
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
