// 영상 렌더링 시작 API 엔드포인트
import { NextRequest } from 'next/server';
import { parseInfographicData } from '@/types/infographic';
import { createRenderJob, startRender } from '@/services/render-service';
import { AppError, handleApiError } from '@/lib/errors';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.data) {
      throw new AppError('VALIDATION_ERROR', {
        message: 'Missing infographic data',
      });
    }

    const data = parseInfographicData(body.data);

    const job = createRenderJob();
    startRender(job.id, data);

    return Response.json({ jobId: job.id, status: job.status });
  } catch (error) {
    return handleApiError(error);
  }
}
