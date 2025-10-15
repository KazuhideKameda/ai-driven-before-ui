# Clerk + Supabase Webhook設定手順

## 1. Supabaseの設定

### 1.1 Supabaseプロジェクトの作成
1. [Supabase](https://supabase.com)にアクセス
2. 新しいプロジェクトを作成
3. プロジェクトのURLとService Role Keyを取得

### 1.2 ユーザーテーブルの作成
1. SupabaseダッシュボードのSQL Editorにアクセス
2. `supabase-schema.sql`の内容を実行してテーブルを作成

### 1.3 環境変数の設定
`.env.local`ファイルに以下を追加：

```env
# Supabase設定
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here

# Clerk設定（既存）
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
CLERK_SECRET_KEY=your_clerk_secret_key_here

# Clerk Webhook設定
CLERK_WEBHOOK_SECRET=your_clerk_webhook_secret_here
```

## 2. Clerkの設定

### 2.1 Webhookの作成
1. [Clerk Dashboard](https://dashboard.clerk.com)にログイン
2. プロジェクトを選択
3. **Webhooks**セクションに移動
4. **Add Endpoint**をクリック
5. 以下の設定を行う：
   - **Endpoint URL**: `https://your-domain.com/api/webhooks/clerk`
   - **Events**: 以下のイベントを選択
     - `user.created`
     - `user.updated`
     - `user.deleted`
6. **Create**をクリック
7. **Signing Secret**をコピーして環境変数に設定

### 2.2 ローカル開発環境でのテスト
1. [ngrok](https://ngrok.com)をインストール
2. ローカルサーバーを起動：
   ```bash
   npm run dev
   ```
3. 別のターミナルでngrokを起動：
   ```bash
   ngrok http 3000
   ```
4. ngrokが提供するHTTPS URLをClerkのWebhookエンドポイントに設定

## 3. 動作確認

### 3.1 ユーザー作成のテスト
1. Clerkのサインアップ機能を使用して新しいユーザーを作成
2. Supabaseのダッシュボードで`users`テーブルを確認
3. 新しいユーザーレコードが作成されていることを確認

### 3.2 ログの確認
1. アプリケーションのログを確認
2. Webhookの処理が正常に完了していることを確認

## 4. トラブルシューティング

### 4.1 よくある問題
- **Webhookが呼ばれない**: ClerkのWebhook設定とURLを確認
- **認証エラー**: 環境変数の設定を確認
- **データベースエラー**: Supabaseのテーブル構造とRLSポリシーを確認

### 4.2 ログの確認方法
- アプリケーションのコンソールログを確認
- Supabaseのログを確認
- ClerkのWebhookログを確認

## 5. セキュリティ考慮事項

- Service Role Keyは絶対に公開しない
- Webhook Secretは適切に管理する
- RLSポリシーが正しく設定されていることを確認
- 本番環境ではHTTPSを使用する
