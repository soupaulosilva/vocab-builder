import { describe, expect, it } from 'vitest';
import { HttpError, NetworkError, TimeoutError, ValidationError } from '@/shared/errors';
import { getErrorMessage, isRateLimitError } from './getErrorMessage';

describe('getErrorMessage', () => {
  it.each([
    [new HttpError(429), /Limite de consultas/],
    [new TimeoutError(), /demorou/],
    [new NetworkError(), /Sem conexão/],
    [new ValidationError(), /formato inesperado/],
    [new HttpError(500), /Não foi possível/],
    ['erro desconhecido', /Não foi possível/],
  ])('deve traduzir %s numa mensagem para a pessoa', (error, expected) => {
    expect(getErrorMessage(error)).toMatch(expected);
  });
});

describe('isRateLimitError', () => {
  it('deve reconhecer apenas HTTP 429', () => {
    expect(isRateLimitError(new HttpError(429))).toBe(true);
    expect(isRateLimitError(new HttpError(500))).toBe(false);
    expect(isRateLimitError(new NetworkError())).toBe(false);
  });
});
