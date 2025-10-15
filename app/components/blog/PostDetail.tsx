import React from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';

interface Post {
  id: number;
  title: string;
  description: string;
  data: string;
}

interface PostDetailProps {
  post: Post;
  onEdit?: () => void;
  onDelete?: () => void;
  onBack?: () => void;
}

export const PostDetail: React.FC<PostDetailProps> = ({ post, onEdit, onDelete, onBack }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {post.title}
              </h1>
              <p className="text-gray-500 dark:text-gray-400">
                作成日時: {formatDate(post.data)}
              </p>
            </div>
            <div className="flex space-x-2 ml-4">
              {onBack && (
                <Button
                  variant="secondary"
                  onClick={onBack}
                >
                  一覧に戻る
                </Button>
              )}
              {onEdit && (
                <Button
                  onClick={onEdit}
                >
                  編集
                </Button>
              )}
              {onDelete && (
                <Button
                  variant="danger"
                  onClick={onDelete}
                >
                  削除
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="prose prose-lg max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 leading-relaxed">
              {post.description}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
