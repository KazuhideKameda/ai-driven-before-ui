import React from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';

interface Post {
  id: number;
  title: string;
  description: string;
  data: string;
}

interface PostListProps {
  posts: Post[];
  onEdit?: (post: Post) => void;
  onDelete?: (postId: number) => void;
  onView?: (post: Post) => void;
}

export const PostList: React.FC<PostListProps> = ({ posts, onEdit, onDelete, onView }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {posts.length === 0 ? (
        <Card>
          <CardContent>
            <p className="text-gray-500 text-center py-8">まだ記事がありません。</p>
          </CardContent>
        </Card>
      ) : (
        posts.map((post) => (
          <Card key={post.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDate(post.data)}
                  </p>
                </div>
                <div className="flex space-x-2 ml-4">
                  {onView && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => onView(post)}
                    >
                      表示
                    </Button>
                  )}
                  {onEdit && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => onEdit(post)}
                    >
                      編集
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => onDelete(post.id)}
                    >
                      削除
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {post.description}
              </p>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};
