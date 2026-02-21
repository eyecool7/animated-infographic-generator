// 렌더링 상태 조회 API 엔드포인트
import { NextRequest } from 'next/server';
import { getRenderJob } from '@/services/render-service';
import { AppError, handleApiError } from '@/lib/errors';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const job = getRenderJob(id);

    if (!job) {
      throw new AppError('NOT_FOUND', { message: 'Render job not found' });
    }

    return Response.json({
      id: job.id,
      status: job.status,
      progress: job.progress,
      ...(job.status === 'done' ? { downloadUrl: `/api/download/${job.id}.mp4` } : {}),
      ...(job.status === 'error' ? { error: job.error } : {}),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
