// 스크립트 분석 API 엔드포인트
import { NextRequest } from 'next/server';
import { z } from 'zod/v4';
import { analyzeScript } from '@/services/analyze-service';
import { AppError, handleApiError } from '@/lib/errors';
import { COLOR_PALETTES, pickRandomPalette } from '@/lib/color-palettes';
import type { InfographicStyle } from '@/types/infographic';

const requestSchema = z.object({
  script: z.string().min(1).max(5000),
  paletteIndex: z.number().int().min(-1).max(COLOR_PALETTES.length - 1).optional(),
  style: z.enum(['graph', 'ppt']).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = requestSchema.safeParse(body);

    if (!result.success) {
      throw new AppError('VALIDATION_ERROR', {
        message: 'Invalid input',
        errors: result.error.issues,
      });
    }

    const { script, paletteIndex, style = 'graph' } = result.data;

    const data = await analyzeScript(script, style as InfographicStyle);

    // 팔레트 선택: 지정 인덱스 또는 랜덤
    const palette = paletteIndex != null && paletteIndex >= 0
      ? COLOR_PALETTES[paletteIndex]
      : pickRandomPalette();

    data.colorPalette = [...palette.colors];
    data.paletteName = palette.name;
    data.style = style as InfographicStyle;
    console.log(`[analyze] Style: ${style}, Palette: ${palette.name} [${palette.colors.join(', ')}]`);

    return Response.json({ data });
  } catch (error) {
    return handleApiError(error);
  }
}
