# New API Endpoint Skill

## 생성 흐름
1. 사용자에게 엔드포인트 정보 질문 (메서드, 경로, 설명)
2. `src/app/api/{경로}/route.ts` 생성
3. `src/services/{name}-service.ts` 생성
4. Zod 스키마 + AppError 에러 처리 포함
5. 테스트 파일 생성
