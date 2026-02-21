#!/bin/bash
# 세션 시작 시 프로젝트 컨텍스트를 로드하고 설정 변경 여부를 확인
echo "=== Session Start ==="
echo "Project: Animated Infographic Generator"
echo "Stack: Next.js 15 + Remotion 4 + OpenAI + Tailwind"
echo ""

# .claude/cache/project-context.md 존재 확인
if [ -f ".claude/cache/project-context.md" ]; then
  echo "Context loaded: .claude/cache/project-context.md"
else
  echo "WARNING: project-context.md not found. Run /refresh."
fi

# .env 존재 확인
if [ ! -f ".env" ]; then
  echo "WARNING: .env file not found. Copy .env.example and set OPENAI_API_KEY."
fi
