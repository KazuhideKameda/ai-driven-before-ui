import { NextRequest, NextResponse } from 'next/server';
import { Webhook } from 'svix';
import { SupabaseUser } from '@/app/lib/supabase';
import { SupabaseUserService, log, LogLevel } from '@/app/lib/userService';

// Clerk Webhookの型定義
interface ClerkWebhookEvent {
  type: string;
  data: {
    id: string;
    email_addresses: Array<{
      email_address: string;
      id: string;
    }>;
    first_name?: string;
    last_name?: string;
    image_url?: string;
    created_at: number;
    updated_at: number;
  };
}

export async function POST(req: NextRequest) {
  try {
    // Webhookシークレットの取得
    const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
    
    if (!webhookSecret) {
      log(LogLevel.ERROR, 'CLERK_WEBHOOK_SECRET is not set');
      return NextResponse.json(
        { error: 'Webhook secret not configured' },
        { status: 500 }
      );
    }

    // リクエストヘッダーから必要な情報を取得
    const svix_id = req.headers.get('svix-id');
    const svix_timestamp = req.headers.get('svix-timestamp');
    const svix_signature = req.headers.get('svix-signature');

    if (!svix_id || !svix_timestamp || !svix_signature) {
      log(LogLevel.ERROR, 'Missing svix headers');
      return NextResponse.json(
        { error: 'Missing svix headers' },
        { status: 400 }
      );
    }

    // リクエストボディを取得
    const body = await req.text();

    // Webhookの検証
    const wh = new Webhook(webhookSecret);
    let evt: ClerkWebhookEvent;

    try {
      evt = wh.verify(body, {
        'svix-id': svix_id,
        'svix-timestamp': svix_timestamp,
        'svix-signature': svix_signature,
      }) as ClerkWebhookEvent;
    } catch (err) {
      log(LogLevel.ERROR, 'Webhook verification failed', err);
      return NextResponse.json(
        { error: 'Webhook verification failed' },
        { status: 400 }
      );
    }

    // イベントタイプに応じて処理
    switch (evt.type) {
      case 'user.created':
        await handleUserCreated(evt.data);
        break;
      case 'user.updated':
        await handleUserUpdated(evt.data);
        break;
      case 'user.deleted':
        await handleUserDeleted(evt.data.id);
        break;
      default:
        log(LogLevel.INFO, `Unhandled event type: ${evt.type}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    log(LogLevel.ERROR, 'Webhook error', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// ユーザー作成時の処理
async function handleUserCreated(userData: ClerkWebhookEvent['data']) {
  const email = userData.email_addresses[0]?.email_address;
  
  if (!email) {
    log(LogLevel.ERROR, 'No email address found for user', { userId: userData.id });
    throw new Error('No email address found');
  }

  const supabaseUser: SupabaseUser = {
    id: userData.id,
    email: email,
    first_name: userData.first_name || null,
    last_name: userData.last_name || null,
    image_url: userData.image_url || null,
    created_at: new Date(userData.created_at).toISOString(),
    updated_at: new Date(userData.updated_at).toISOString(),
  };

  const result = await SupabaseUserService.createUser(supabaseUser);
  if (!result.success) {
    throw new Error(result.error || 'Failed to create user');
  }
}

// ユーザー更新時の処理
async function handleUserUpdated(userData: ClerkWebhookEvent['data']) {
  const email = userData.email_addresses[0]?.email_address;
  
  if (!email) {
    log(LogLevel.ERROR, 'No email address found for user', { userId: userData.id });
    throw new Error('No email address found');
  }

  const updateData: Partial<SupabaseUser> = {
    email: email,
    first_name: userData.first_name || null,
    last_name: userData.last_name || null,
    image_url: userData.image_url || null,
    updated_at: new Date(userData.updated_at).toISOString(),
  };

  const result = await SupabaseUserService.updateUser(userData.id, updateData);
  if (!result.success) {
    throw new Error(result.error || 'Failed to update user');
  }
}

// ユーザー削除時の処理
async function handleUserDeleted(userId: string) {
  const result = await SupabaseUserService.deleteUser(userId);
  if (!result.success) {
    throw new Error(result.error || 'Failed to delete user');
  }
}
