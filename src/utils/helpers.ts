// Utility functions for the blog application

// Debounce function to limit API calls during search
export const debounce = <T extends (...args: any[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Generate a random ID for new posts (since JSONPlaceholder returns fixed IDs)
export const generateId = (): number => {
  return Math.floor(Math.random() * 10000) + 1000;
};

// Truncate text for previews
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

// Format date for display
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

// Validate post data
export const validatePost = (title: string, body: string): string | null => {
  if (!title.trim()) return 'Title is required';
  if (!body.trim()) return 'Content is required';
  if (title.trim().length < 3) return 'Title must be at least 3 characters';
  if (body.trim().length < 10) return 'Content must be at least 10 characters';
  return null;
};