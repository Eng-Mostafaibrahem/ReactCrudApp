// Form component for creating and editing blog posts
import React, { useState, useEffect } from 'react';
import { Post } from '../types';
import { validatePost } from '../utils/helpers';
import { LoadingSpinner } from './LoadingSpinner';

interface BlogFormProps {
  post?: Post;
  onSubmit: (postData: Omit<Post, 'id'>) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export const BlogForm: React.FC<BlogFormProps> = ({
  post,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    userId: 1,
  });
  const [errors, setErrors] = useState<string | null>(null);

  // Pre-populate form if editing existing post
  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title,
        body: post.body,
        userId: post.userId,
      });
    }
  }, [post]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    const validationError = validatePost(formData.title, formData.body);
    if (validationError) {
      setErrors(validationError);
      return;
    }

    setErrors(null);
    
    try {
      await onSubmit(formData);
      // Reset form after successful submission (only for new posts)
      if (!post) {
        setFormData({ title: '', body: '', userId: 1 });
      }
    } catch (error) {
      setErrors('Failed to save post. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear errors when user starts typing
    if (errors) setErrors(null);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors && (
        <div className="bg-red-50 border border-red-200 rounded p-3 text-red-700 text-sm">
          {errors}
        </div>
      )}
      
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          disabled={loading}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
          placeholder="Enter post title..."
        />
      </div>

      <div>
        <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-2">
          Content *
        </label>
        <textarea
          id="body"
          name="body"
          value={formData.body}
          onChange={handleChange}
          disabled={loading}
          rows={8}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors resize-vertical"
          placeholder="Enter post content..."
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {loading && <LoadingSpinner size="small" />}
          <span>{post ? 'Update Post' : 'Create Post'}</span>
        </button>
      </div>
    </form>
  );
};