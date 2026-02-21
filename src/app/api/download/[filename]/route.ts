// MP4 파일 다운로드 API 엔드포인트
import { NextRequest } from 'next/server';
import { readFile } from 'fs/promises';
import path from 'path';
import { AppError, handleApiError } from '@/lib/errors';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;

    if (!/^[\w-]+\.mp4$/.test(filename)) {
      throw new AppError('VALIDATION_ERROR', { message: 'Invalid filename' });
    }

    const filePath = path.resolve(process.cwd(), 'out', filename);
    const file = await readFile(filePath).catch(() => null);

    if (!file) {
      throw new AppError('NOT_FOUND', { message: 'File not found' });
    }

    return new Response(file, {
      headers: {
        'Content-Type': 'video/mp4',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': String(file.length),
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
