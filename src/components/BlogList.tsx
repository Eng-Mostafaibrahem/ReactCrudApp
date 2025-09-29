// Component for displaying the list of blog posts
import React from 'react';
import { BlogPost } from './BlogPost';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';
import { useBlog } from '../context/BlogContext';
import { Post } from '../types';

interface BlogListProps {
  onEdit: (post: Post) => void;
}

export const BlogList: React.FC<BlogListProps> = ({ onEdit }) => {
  const { filteredPosts, loading, error, deletePost } = useBlog();

  if (loading && filteredPosts.length === 0) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        className="mb-6"
      />
    );
  }

  if (filteredPosts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-2">No posts found</div>
        <p className="text-gray-400">
          {filteredPosts.length === 0 && !loading ? 'Try adjusting your search terms.' : 'Create your first blog post!'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {filteredPosts.map((post) => (
        <div key={post.id} className="relative">
          <BlogPost
            post={post}
            onEdit={onEdit}
            onDelete={deletePost}
          />
        </div>
      ))}
    </div>
  );
};