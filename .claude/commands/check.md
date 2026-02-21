# /check

빠른 상태 체크. 다음 명령을 순서대로 실행하고 한 줄 요약:

```bash
bun tsc --noEmit    # 타입 체크
bun lint            # 린트
bun test            # 테스트 (있으면)
```

결과를 ✅/❌ 이모지로 한 줄 요약.
