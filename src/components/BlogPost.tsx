// Individual blog post component
import React from 'react';
import { CreditCard as Edit2, Trash2, User } from 'lucide-react';
import { Post } from '../types';
import { truncateText } from '../utils/helpers';

interface BlogPostProps {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (id: number) => void;
  isDeleting?: boolean;
}

export const BlogPost: React.FC<BlogPostProps> = React.memo(({
  post,
  onEdit,
  onDelete,
  isDeleting = false,
}) => {
  const handleEdit = () => onEdit(post);
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      onDelete(post.id);
    }
  };

  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-200">
      {/* Post header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center text-sm text-gray-500">
          <User className="w-4 h-4 mr-1" />
          <span>User {post.userId}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleEdit}
            disabled={isDeleting}
            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Edit post"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Delete post"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Post content */}
      <h2 className="text-xl font-semibold text-gray-900 mb-3 leading-tight">
        {post.title}
      </h2>
      <p className="text-gray-700 leading-relaxed">
        {truncateText(post.body, 200)}
      </p>

      {/* Deletion overlay */}
      {isDeleting && (
        <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center rounded-lg">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Deleting...</p>
          </div>
        </div>
      )}
    </article>
  );
});

BlogPost.displayName = 'BlogPost';