import { NextRequest, NextResponse } from 'next/server';
import { testWebhookIntegration, validateEnvironmentVariables } from '@/app/lib/testUtils';

export async function GET(req: NextRequest) {
  try {
    // 環境変数の検証
    if (!validateEnvironmentVariables()) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required environment variables' 
        },
        { status: 500 }
      );
    }

    // Webhook統合のテスト
    const testResult = await testWebhookIntegration();
    
    if (testResult) {
      return NextResponse.json({
        success: true,
        message: 'Webhook integration test completed successfully',
        timestamp: new Date().toISOString(),
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: 'Webhook integration test failed',
          timestamp: new Date().toISOString(),
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Test endpoint error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Test endpoint failed',
        details: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
