import { describe, expect, it } from 'vitest';
import { HttpError, NetworkError, TimeoutError, ValidationError } from '@/shared/errors';
import { getRetryDelayMs, MAX_RETRIES, shouldRetryRequest } from './queryConfig';

describe('shouldRetryRequest', () => {
  it.each([new NetworkError(), new TimeoutError(), new HttpError(500), new HttpError(503)])(
    'deve repetir falhas temporárias: %s',
    (error) => {
      expect(shouldRetryRequest(0, error)).toBe(true);
    },
  );

  it.each([new HttpError(429), new HttpError(404), new ValidationError()])(
    'não deve repetir erros definitivos: %s',
    (error) => {
      expect(shouldRetryRequest(0, error)).toBe(false);
    },
  );

  it('deve parar depois do número máximo de novas tentativas', () => {
    expect(shouldRetryRequest(MAX_RETRIES, new NetworkError())).toBe(false);
  });
});

describe('getRetryDelayMs', () => {
  it('deve dobrar a espera a cada tentativa, até o limite', () => {
    expect(getRetryDelayMs(0)).toBe(1000);
    expect(getRetryDelayMs(1)).toBe(2000);
    expect(getRetryDelayMs(10)).toBe(30_000);
  });
});
