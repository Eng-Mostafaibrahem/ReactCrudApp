// Context for managing blog state throughout the application
import React, { createContext, useContext, useReducer, useEffect, useMemo, useCallback } from 'react';
import { Post, BlogContextType } from '../types';
import { apiService } from '../services/api';
import { generateId } from '../utils/helpers';

// Action types for the reducer
type BlogAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_POSTS'; payload: Post[] }
  | { type: 'ADD_POST'; payload: Post }
  | { type: 'UPDATE_POST'; payload: { id: number; post: Partial<Post> } }
  | { type: 'DELETE_POST'; payload: number }
  | { type: 'SET_SEARCH_TERM'; payload: string };

interface BlogState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
}

const initialState: BlogState = {
  posts: [],
  loading: false,
  error: null,
  searchTerm: '',
};

// Reducer function for managing blog state
const blogReducer = (state: BlogState, action: BlogAction): BlogState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_POSTS':
      return { ...state, posts: action.payload, loading: false, error: null };
    case 'ADD_POST':
      return { ...state, posts: [action.payload, ...state.posts] };
    case 'UPDATE_POST':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.id === action.payload.id 
            ? { ...post, ...action.payload.post }
            : post
        ),
      };
    case 'DELETE_POST':
      return {
        ...state,
        posts: state.posts.filter(post => post.id !== action.payload),
      };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    default:
      return state;
  }
};

const BlogContext = createContext<BlogContextType | undefined>(undefined);

// Blog provider component
export const BlogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(blogReducer, initialState);

  // Fetch posts on component mount
  useEffect(() => {
    const fetchPosts = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const posts = await apiService.getPosts();
        dispatch({ type: 'SET_POSTS', payload: posts });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch posts' });
      }
    };

    fetchPosts();
  }, []);

  // Filter posts based on search term
  const filteredPosts = useMemo(() => {
    if (!state.searchTerm) return state.posts;
    
    const searchLower = state.searchTerm.toLowerCase();
    return state.posts.filter(post =>
      post.title.toLowerCase().includes(searchLower) ||
      post.body.toLowerCase().includes(searchLower)
    );
  }, [state.posts, state.searchTerm]);

  // Create a new post
  const createPost = useCallback(async (postData: Omit<Post, 'id'>) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Optimistic update
      const newPost: Post = {
        ...postData,
        id: generateId(),
      };
      dispatch({ type: 'ADD_POST', payload: newPost });
      
      // Simulate API call (JSONPlaceholder doesn't persist data)
      await apiService.createPost(postData);
      dispatch({ type: 'SET_LOADING', payload: false });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to create post' });
    }
  }, []);

  // Update an existing post
  const updatePost = useCallback(async (id: number, postData: Partial<Post>) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Optimistic update
      dispatch({ type: 'UPDATE_POST', payload: { id, post: postData } });
      
      // Simulate API call
      await apiService.updatePost(id, postData);
      dispatch({ type: 'SET_LOADING', payload: false });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update post' });
    }
  }, []);

  // Delete a post
  const deletePost = useCallback(async (id: number) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Optimistic update
      dispatch({ type: 'DELETE_POST', payload: id });
      
      // Simulate API call
      await apiService.deletePost(id);
      dispatch({ type: 'SET_LOADING', payload: false });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete post' });
    }
  }, []);

  // Set search term
  const setSearchTerm = useCallback((term: string) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: term });
  }, []);

  const value: BlogContextType = useMemo(() => ({
    posts: state.posts,
    loading: state.loading,
    error: state.error,
    searchTerm: state.searchTerm,
    filteredPosts,
    createPost,
    updatePost,
    deletePost,
    setSearchTerm,
  }), [
    state.posts,
    state.loading,
    state.error,
    state.searchTerm,
    filteredPosts,
    createPost,
    updatePost,
    deletePost,
    setSearchTerm,
  ]);

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
};

// Custom hook to use the blog context
export const useBlog = (): BlogContextType => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};