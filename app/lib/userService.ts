import { supabase, SupabaseUser } from './supabase';

// ログレベル
export enum LogLevel {
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
  DEBUG = 'debug',
}

// ログ関数
export function log(level: LogLevel, message: string, data?: any) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
  
  switch (level) {
    case LogLevel.ERROR:
      console.error(logMessage, data || '');
      break;
    case LogLevel.WARN:
      console.warn(logMessage, data || '');
      break;
    case LogLevel.DEBUG:
      console.debug(logMessage, data || '');
      break;
    default:
      console.log(logMessage, data || '');
  }
}

// Webhook処理結果の型定義
export interface WebhookResult {
  success: boolean;
  message: string;
  error?: string;
}

// ユーザー操作の結果型定義
export interface UserOperationResult {
  success: boolean;
  user?: SupabaseUser;
  error?: string;
}

// Supabaseユーザー操作のユーティリティ関数
export class SupabaseUserService {
  // ユーザーを作成
  static async createUser(userData: SupabaseUser): Promise<UserOperationResult> {
    try {
      log(LogLevel.INFO, 'Creating user in Supabase', { userId: userData.id });
      
      const { data, error } = await supabase
        .from('users')
        .insert([userData])
        .select()
        .single();

      if (error) {
        log(LogLevel.ERROR, 'Failed to create user in Supabase', error);
        return { success: false, error: error.message };
      }

      log(LogLevel.INFO, 'User created successfully in Supabase', { userId: userData.id });
      return { success: true, user: data };
    } catch (error) {
      log(LogLevel.ERROR, 'Unexpected error creating user', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // ユーザーを更新
  static async updateUser(userId: string, userData: Partial<SupabaseUser>): Promise<UserOperationResult> {
    try {
      log(LogLevel.INFO, 'Updating user in Supabase', { userId });
      
      const { data, error } = await supabase
        .from('users')
        .update({
          ...userData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)
        .select()
        .single();

      if (error) {
        log(LogLevel.ERROR, 'Failed to update user in Supabase', error);
        return { success: false, error: error.message };
      }

      log(LogLevel.INFO, 'User updated successfully in Supabase', { userId });
      return { success: true, user: data };
    } catch (error) {
      log(LogLevel.ERROR, 'Unexpected error updating user', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // ユーザーを削除
  static async deleteUser(userId: string): Promise<UserOperationResult> {
    try {
      log(LogLevel.INFO, 'Deleting user from Supabase', { userId });
      
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', userId);

      if (error) {
        log(LogLevel.ERROR, 'Failed to delete user from Supabase', error);
        return { success: false, error: error.message };
      }

      log(LogLevel.INFO, 'User deleted successfully from Supabase', { userId });
      return { success: true };
    } catch (error) {
      log(LogLevel.ERROR, 'Unexpected error deleting user', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // ユーザーを取得
  static async getUser(userId: string): Promise<UserOperationResult> {
    try {
      log(LogLevel.DEBUG, 'Fetching user from Supabase', { userId });
      
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        log(LogLevel.ERROR, 'Failed to fetch user from Supabase', error);
        return { success: false, error: error.message };
      }

      return { success: true, user: data };
    } catch (error) {
      log(LogLevel.ERROR, 'Unexpected error fetching user', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }
}
