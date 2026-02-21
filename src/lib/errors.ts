// AppError 클래스 및 에러 코드 정의

export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'AUTH_FAILED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'RATE_LIMITED'
  | 'INTERNAL_ERROR';

const ERROR_STATUS_MAP: Record<ErrorCode, number> = {
  VALIDATION_ERROR: 400,
  AUTH_FAILED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  RATE_LIMITED: 429,
  INTERNAL_ERROR: 500,
};

export class AppError extends Error {
  public readonly status: number;

  constructor(
    public readonly code: ErrorCode,
    public readonly details?: Record<string, unknown>,
    public readonly isOperational: boolean = true
  ) {
    super(code);
    this.status = ERROR_STATUS_MAP[code];
    this.name = 'AppError';
  }

  toJSON() {
    return {
      error: this.code,
      status: this.status,
      ...(this.isOperational && this.details ? { details: this.details } : {}),
    };
  }
}

export function handleApiError(error: unknown): Response {
  if (error instanceof AppError) {
    return Response.json(error.toJSON(), { status: error.status });
  }

  console.error('Unexpected error:', error);
  const fallback = new AppError('INTERNAL_ERROR', undefined, false);
  return Response.json(fallback.toJSON(), { status: 500 });
}
