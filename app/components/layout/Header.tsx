import React from 'react';
import { Button } from '../ui/Button';

interface HeaderProps {
  onCreatePost?: () => void;
  onViewPosts?: () => void;
  isAuthenticated?: boolean;
  onSignOut?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onCreatePost, 
  onViewPosts, 
  isAuthenticated = false,
  onSignOut 
}) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              AI Driven Blog
            </h1>
          </div>
          
          <nav className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {onViewPosts && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={onViewPosts}
                  >
                    記事一覧
                  </Button>
                )}
                {onCreatePost && (
                  <Button
                    size="sm"
                    onClick={onCreatePost}
                  >
                    新規作成
                  </Button>
                )}
                {onSignOut && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={onSignOut}
                  >
                    サインアウト
                  </Button>
                )}
              </>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                サインインしてください
              </p>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};
