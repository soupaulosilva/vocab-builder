import { HttpError, ValidationError } from '@/shared/errors';
import { HTTP_STATUS_SERVER_ERROR_MIN } from '@/shared/http';

const MS_PER_SECOND = 1000;
const SECONDS_PER_DAY = 86_400;
const HISTORY_RETENTION_DAYS = 30;
const RETRY_MAX_DELAY_SECONDS = 30;
const RETRY_BASE_DELAY_MS = MS_PER_SECOND;
const RETRY_MAX_DELAY_MS = RETRY_MAX_DELAY_SECONDS * MS_PER_SECOND;

/** Quanto tempo o histórico fica em cache e salvo no navegador. */
export const WORD_HISTORY_MAX_AGE_MS = HISTORY_RETENTION_DAYS * SECONDS_PER_DAY * MS_PER_SECOND;

/** Novas tentativas, além da primeira, para falhas temporárias. */
export const MAX_RETRIES = 2;

/** Muda quando o formato do cache salvo mudar, para descartar caches antigos. */
export const QUERY_CACHE_BUSTER = 'vocab-v1';

export const QUERY_CACHE_STORAGE_KEY = 'vocab-fiap:cache';

/** Só repete falhas temporárias: rede, timeout e HTTP 5xx. HTTP 429 e outros 4xx não. */
export function shouldRetryRequest(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_RETRIES || error instanceof ValidationError) {
    return false;
  }

  if (error instanceof HttpError) {
    return error.status >= HTTP_STATUS_SERVER_ERROR_MIN;
  }

  return true;
}

/** Espera crescente entre tentativas: 1 s, 2 s, 4 s... até 30 s. */
export function getRetryDelayMs(attemptIndex: number): number {
  return Math.min(RETRY_BASE_DELAY_MS * 2 ** attemptIndex, RETRY_MAX_DELAY_MS);
}
