// Remotion 영상 렌더링 서비스 (서버사이드 MP4 생성)
import path from 'path';
import type { InfographicData } from '@/types/infographic';

interface RenderJob {
  id: string;
  status: 'pending' | 'rendering' | 'done' | 'error';
  progress: number;
  outputPath?: string;
  error?: string;
}

const renderJobs = new Map<string, RenderJob>();

export function createRenderJob(): RenderJob {
  const id = crypto.randomUUID();
  const job: RenderJob = {
    id,
    status: 'pending',
    progress: 0,
  };
  renderJobs.set(id, job);
  return job;
}

export function getRenderJob(id: string): RenderJob | undefined {
  return renderJobs.get(id);
}

export async function startRender(
  jobId: string,
  data: InfographicData
): Promise<void> {
  const job = renderJobs.get(jobId);
  if (!job) return;

  job.status = 'rendering';

  try {
    const { bundle } = await import('@remotion/bundler');
    const { renderMedia, selectComposition } = await import('@remotion/renderer');

    const bundleLocation = await bundle({
      entryPoint: path.resolve(process.cwd(), 'src/remotion/index.ts'),
      onProgress: (progress) => {
        job.progress = Math.round(progress * 30);
      },
    });

    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: 'Infographic',
      inputProps: { data },
    });

    const outputPath = path.resolve(
      process.cwd(),
      'out',
      `${jobId}.mp4`
    );

    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: 'h264',
      outputLocation: outputPath,
      inputProps: { data },
      onProgress: ({ progress }) => {
        job.progress = 30 + Math.round(progress * 70);
      },
    });

    job.status = 'done';
    job.progress = 100;
    job.outputPath = outputPath;
  } catch (error) {
    job.status = 'error';
    job.error = error instanceof Error ? error.message : String(error);
  }
}
