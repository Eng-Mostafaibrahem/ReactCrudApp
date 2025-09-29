// API service for handling HTTP requests to JSONPlaceholder
import { Post } from '../types';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Fetch all posts
  async getPosts(): Promise<Post[]> {
    return this.request<Post[]>('/posts');
  }

  // Create a new post (simulated - JSONPlaceholder doesn't persist data)
  async createPost(post: Omit<Post, 'id'>): Promise<Post> {
    return this.request<Post>('/posts', {
      method: 'POST',
      body: JSON.stringify(post),
    });
  }

  // Update an existing post
  async updatePost(id: number, post: Partial<Post>): Promise<Post> {
    return this.request<Post>(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(post),
    });
  }

  // Delete a post
  async deletePost(id: number): Promise<void> {
    await this.request(`/posts/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();