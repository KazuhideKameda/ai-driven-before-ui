import { useState, useEffect } from 'react';

interface Post {
  id: number;
  title: string;
  description: string;
  data: string;
}

interface UsePostsReturn {
  posts: Post[];
  loading: boolean;
  error: string | null;
  createPost: (post: Omit<Post, 'id'>) => Promise<void>;
  updatePost: (id: number, post: Omit<Post, 'id'>) => Promise<void>;
  deletePost: (id: number) => Promise<void>;
  fetchPosts: () => Promise<void>;
}

export const usePosts = (): UsePostsReturn => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/blog');
      if (!response.ok) {
        throw new Error('記事の取得に失敗しました');
      }
      const data = await response.json();
      setPosts(data.posts || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  const createPost = async (post: Omit<Post, 'id'>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/blog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(post),
      });
      
      if (!response.ok) {
        throw new Error('記事の作成に失敗しました');
      }
      
      const data = await response.json();
      setPosts(prev => [...prev, data.post]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updatePost = async (id: number, post: Omit<Post, 'id'>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/blog/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(post),
      });
      
      if (!response.ok) {
        throw new Error('記事の更新に失敗しました');
      }
      
      const data = await response.json();
      setPosts(prev => prev.map(p => p.id === id ? data.post : p));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deletePost = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/blog/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('記事の削除に失敗しました');
      }
      
      setPosts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {
    posts,
    loading,
    error,
    createPost,
    updatePost,
    deletePost,
    fetchPosts,
  };
};
