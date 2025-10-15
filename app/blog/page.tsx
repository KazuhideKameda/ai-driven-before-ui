'use client';

import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { PostList } from '../components/blog/PostList';
import { PostForm } from '../components/blog/PostForm';
import { PostDetail } from '../components/blog/PostDetail';
import { usePosts } from '../hooks/usePosts';
import { usePost } from '../hooks/usePost';

type ViewMode = 'list' | 'create' | 'edit' | 'detail';

export default function BlogPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [editingPost, setEditingPost] = useState<any>(null);
  const [viewingPostId, setViewingPostId] = useState<number | null>(null);
  
  const { posts, loading, error, createPost, updatePost, deletePost } = usePosts();
  const { post, loading: postLoading, error: postError, fetchPost } = usePost();

  const handleCreatePost = async (postData: any) => {
    try {
      await createPost(postData);
      setViewMode('list');
    } catch (err) {
      console.error('Failed to create post:', err);
    }
  };

  const handleEditPost = async (postData: any) => {
    if (!editingPost?.id) return;
    
    try {
      await updatePost(editingPost.id, postData);
      setViewMode('list');
      setEditingPost(null);
    } catch (err) {
      console.error('Failed to update post:', err);
    }
  };

  const handleDeletePost = async (postId: number) => {
    if (!confirm('この記事を削除してもよろしいですか？')) return;
    
    try {
      await deletePost(postId);
      if (viewMode === 'detail' && viewingPostId === postId) {
        setViewMode('list');
        setViewingPostId(null);
      }
    } catch (err) {
      console.error('Failed to delete post:', err);
    }
  };

  const handleViewPost = async (post: any) => {
    setViewingPostId(post.id);
    await fetchPost(post.id);
    setViewMode('detail');
  };

  const handleEditClick = (post: any) => {
    setEditingPost(post);
    setViewMode('edit');
  };

  const handleBackToList = () => {
    setViewMode('list');
    setEditingPost(null);
    setViewingPostId(null);
  };

  const renderContent = () => {
    if (loading || postLoading) {
      return (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">読み込み中...</span>
        </div>
      );
    }

    if (error || postError) {
      return (
        <div className="text-center py-12">
          <p className="text-red-600 dark:text-red-400">
            {error || postError}
          </p>
        </div>
      );
    }

    switch (viewMode) {
      case 'create':
        return (
          <PostForm
            onSubmit={handleCreatePost}
            onCancel={handleBackToList}
            isLoading={loading}
          />
        );
      
      case 'edit':
        return (
          <PostForm
            post={editingPost}
            onSubmit={handleEditPost}
            onCancel={handleBackToList}
            isLoading={loading}
          />
        );
      
      case 'detail':
        if (!post) return null;
        return (
          <PostDetail
            post={post}
            onEdit={() => handleEditClick(post)}
            onDelete={() => handleDeletePost(post.id)}
            onBack={handleBackToList}
          />
        );
      
      case 'list':
      default:
        return (
          <PostList
            posts={posts}
            onView={handleViewPost}
            onEdit={handleEditClick}
            onDelete={handleDeletePost}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header
        onCreatePost={() => setViewMode('create')}
        onViewPosts={() => setViewMode('list')}
        isAuthenticated={true}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {viewMode === 'create' ? '新しい記事を作成' :
             viewMode === 'edit' ? '記事を編集' :
             viewMode === 'detail' ? '記事詳細' :
             'ブログ記事一覧'}
          </h1>
        </div>
        
        {renderContent()}
      </main>
    </div>
  );
}
