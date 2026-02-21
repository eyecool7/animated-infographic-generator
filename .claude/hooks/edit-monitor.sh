#!/bin/bash
# 수정 패턴 모니터링 — 편집 로그 기록
FILE="$1"
TIMESTAMP=$(date +%Y-%m-%dT%H:%M:%S)

if [ -d ".claude/cache" ]; then
  echo "{\"file\":\"$FILE\",\"time\":\"$TIMESTAMP\"}" >> .claude/cache/edit-log.jsonl
fi
