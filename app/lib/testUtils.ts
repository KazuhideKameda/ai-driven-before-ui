import { SupabaseUserService } from './userService';

// テスト用のユーザーデータ
export const testUserData = {
  id: 'test_user_123',
  email: 'test@example.com',
  first_name: 'Test',
  last_name: 'User',
  image_url: 'https://example.com/avatar.jpg',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

// Webhookテスト用の関数
export async function testWebhookIntegration() {
  console.log('🧪 Testing Webhook Integration...');
  
  try {
    // 1. ユーザー作成のテスト
    console.log('1. Testing user creation...');
    const createResult = await SupabaseUserService.createUser(testUserData);
    if (createResult.success) {
      console.log('✅ User creation test passed');
    } else {
      console.error('❌ User creation test failed:', createResult.error);
      return false;
    }

    // 2. ユーザー取得のテスト
    console.log('2. Testing user retrieval...');
    const getResult = await SupabaseUserService.getUser(testUserData.id);
    if (getResult.success && getResult.user) {
      console.log('✅ User retrieval test passed');
    } else {
      console.error('❌ User retrieval test failed:', getResult.error);
      return false;
    }

    // 3. ユーザー更新のテスト
    console.log('3. Testing user update...');
    const updateData = {
      first_name: 'Updated',
      last_name: 'Name',
    };
    const updateResult = await SupabaseUserService.updateUser(testUserData.id, updateData);
    if (updateResult.success) {
      console.log('✅ User update test passed');
    } else {
      console.error('❌ User update test failed:', updateResult.error);
      return false;
    }

    // 4. ユーザー削除のテスト
    console.log('4. Testing user deletion...');
    const deleteResult = await SupabaseUserService.deleteUser(testUserData.id);
    if (deleteResult.success) {
      console.log('✅ User deletion test passed');
    } else {
      console.error('❌ User deletion test failed:', deleteResult.error);
      return false;
    }

    console.log('🎉 All webhook integration tests passed!');
    return true;
  } catch (error) {
    console.error('❌ Webhook integration test failed:', error);
    return false;
  }
}

// 環境変数の検証
export function validateEnvironmentVariables(): boolean {
  const requiredVars = [
    'NEXT_PUBLIC_SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
    'CLERK_WEBHOOK_SECRET',
  ];

  const missingVars = requiredVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('❌ Missing environment variables:', missingVars);
    return false;
  }

  console.log('✅ All required environment variables are set');
  return true;
}
