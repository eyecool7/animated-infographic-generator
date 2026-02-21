// 스크립트 분석 API 엔드포인트
import { NextRequest } from 'next/server';
import { z } from 'zod/v4';
import { analyzeScript } from '@/services/analyze-service';
import { AppError, handleApiError } from '@/lib/errors';

const requestSchema = z.object({
  script: z.string().min(1).max(5000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = requestSchema.safeParse(body);

    if (!result.success) {
      throw new AppError('VALIDATION_ERROR', {
        message: 'Invalid script input',
        errors: result.error.issues,
      });
    }

    const data = await analyzeScript(result.data.script);
    return Response.json({ data });
  } catch (error) {
    return handleApiError(error);
  }
}
