import { useState, useEffect } from 'react';

interface Post {
  id: number;
  title: string;
  description: string;
  data: string;
}

interface UsePostReturn {
  post: Post | null;
  loading: boolean;
  error: string | null;
  fetchPost: (id: number) => Promise<void>;
}

export const usePost = (): UsePostReturn => {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPost = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/blog/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('記事が見つかりません');
        }
        throw new Error('記事の取得に失敗しました');
      }
      const data = await response.json();
      setPost(data.post);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  return {
    post,
    loading,
    error,
    fetchPost,
  };
};
