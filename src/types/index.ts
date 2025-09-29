// Type definitions for the blog application
export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface BlogContextType {
  posts: Post[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  filteredPosts: Post[];
  createPost: (post: Omit<Post, 'id'>) => Promise<void>;
  updatePost: (id: number, post: Partial<Post>) => Promise<void>;
  deletePost: (id: number) => Promise<void>;
  setSearchTerm: (term: string) => void;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
}