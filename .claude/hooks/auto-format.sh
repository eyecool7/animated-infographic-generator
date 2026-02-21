#!/bin/bash
# PostToolUse hook — 자동 포맷팅
# ⚠️ 포맷터 감지된 프로젝트에서만 활성화 (setup 4단계에서 결정)

# setup이 감지된 포맷터에 맞게 아래 블록 활성화
# prettier:
#   {{PKG_MANAGER}}x prettier --write "$1" 2>/dev/null
# biome:
#   {{PKG_MANAGER}}x biome format --write "$1" 2>/dev/null
# eslint:
#   {{PKG_MANAGER}}x eslint --fix "$1" 2>/dev/null

# fallback: 설정 파일 자동 감지
if [ -f ".prettierrc" ] || [ -f ".prettierrc.json" ] || [ -f "prettier.config.js" ] || [ -f "prettier.config.mjs" ]; then
  npx prettier --write "$1" 2>/dev/null
elif [ -f "biome.json" ] || [ -f "biome.jsonc" ]; then
  npx biome format --write "$1" 2>/dev/null
elif [ -f ".eslintrc" ] || [ -f ".eslintrc.json" ] || [ -f "eslint.config.js" ] || [ -f "eslint.config.mjs" ]; then
  npx eslint --fix "$1" 2>/dev/null
fi
