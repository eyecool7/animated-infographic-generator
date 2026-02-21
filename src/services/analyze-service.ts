// 스크립트 텍스트를 AI로 분석하여 인포그래픽 데이터를 추출하는 서비스
import OpenAI from 'openai';
import { parseInfographicData, type InfographicData } from '@/types/infographic';
import { AppError } from '@/lib/errors';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert data visualization designer.
Analyze the given script text and extract key information to create an animated infographic video.

Return a JSON object:
{
  "title": "string",
  "scenes": [ ... ],
  "totalDurationInFrames": number (sum of all scene durations)
}

Each scene has: type, title, durationInFrames (90-180, at 30fps), transition ("fadeIn"|"slideUp"|"scaleIn"), and type-specific fields.

SCENE TYPES (use EXACTLY these field names):

1. barChart — { "type": "barChart", "title": "...", "durationInFrames": 120, "transition": "fadeIn", "data": [{"label": "A", "value": 100}, {"label": "B", "value": 200}] }

2. timeline — { "type": "timeline", "title": "...", "durationInFrames": 120, "transition": "slideUp", "events": [{"year": "2020", "description": "..."}] }

3. keyPoints — { "type": "keyPoints", "title": "...", "durationInFrames": 120, "transition": "fadeIn", "points": [{"text": "..."}] }

4. statistics — { "type": "statistics", "title": "...", "durationInFrames": 120, "transition": "scaleIn", "stats": [{"label": "Revenue", "value": "$1.8B", "suffix": ""}] }

5. comparison — { "type": "comparison", "title": "...", "durationInFrames": 150, "transition": "fadeIn", "items": [{"label": "A", "values": [10, 20]}], "categories": ["2023", "2024"] }

IMPORTANT: Each scene MUST include ONLY the fields shown above for its type. Do NOT mix fields between types.
Create 3-5 scenes. Return ONLY valid JSON.`;

export async function analyzeScript(script: string): Promise<InfographicData> {
  const MAX_RETRIES = 2;
  const RETRY_DELAYS = [1000, 3000];

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: script },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 4000,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error('Empty response from OpenAI');
      }

      const parsed = JSON.parse(content);
      console.log('[analyze-service] GPT response:', JSON.stringify(parsed, null, 2));
      return parseInfographicData(parsed);
    } catch (error) {
      console.error(`[analyze-service] Attempt ${attempt + 1} failed:`, error);

      if (attempt < MAX_RETRIES) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS[attempt]));
        continue;
      }

      throw new AppError('INTERNAL_ERROR', {
        message: 'Failed to analyze script after retries',
        originalError: error instanceof Error ? error.message : String(error),
      });
    }
  }

  throw new AppError('INTERNAL_ERROR', { message: 'Unreachable' });
}
