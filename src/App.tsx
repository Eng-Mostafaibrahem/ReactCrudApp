// Main application component
import React, { useState, useCallback } from 'react';
import { PlusCircle, BookOpen } from 'lucide-react';
import { BlogProvider, useBlog } from './context/BlogContext';
import { BlogList } from './components/BlogList';
import { BlogForm } from './components/BlogForm';
import { SearchBar } from './components/SearchBar';
import { Modal } from './components/Modal';
import { Post } from './types';

// Main blog application component
const BlogApp: React.FC = () => {
  const { createPost, updatePost, loading, filteredPosts, searchTerm } = useBlog();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  // Handle opening the create post modal
  const handleCreatePost = useCallback(() => {
    setEditingPost(null);
    setIsModalOpen(true);
  }, []);

  // Handle opening the edit post modal
  const handleEditPost = useCallback((post: Post) => {
    setEditingPost(post);
    setIsModalOpen(true);
  }, []);

  // Handle closing the modal
  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingPost(null);
  }, []);

  // Handle form submission for both create and edit
  const handleFormSubmit = useCallback(async (postData: Omit<Post, 'id'>) => {
    try {
      if (editingPost) {
        await updatePost(editingPost.id, postData);
      } else {
        await createPost(postData);
      }
      handleCloseModal();
    } catch (error) {
      // Error handling is done in the context
      console.error('Error saving post:', error);
    }
  }, [editingPost, updatePost, createPost, handleCloseModal]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">React Blog</h1>
                <p className="text-sm text-gray-500">
                  {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
                  {searchTerm && ` matching "${searchTerm}"`}
                </p>
              </div>
            </div>
            <button
              onClick={handleCreatePost}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <PlusCircle className="w-5 h-5" />
              <span>New Post</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search bar */}
        <SearchBar />

        {/* Blog posts list */}
        <BlogList onEdit={handleEditPost} />

        {/* Create/Edit post modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingPost ? 'Edit Post' : 'Create New Post'}
          size="large"
        >
          <BlogForm
            post={editingPost || undefined}
            onSubmit={handleFormSubmit}
            onCancel={handleCloseModal}
            loading={loading}
          />
        </Modal>
      </main>
    </div>
  );
};

// Root App component with provider
function App() {
  return (
    <BlogProvider>
      <BlogApp />
    </BlogProvider>
  );
}

export default App;