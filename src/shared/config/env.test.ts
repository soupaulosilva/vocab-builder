import { describe, expect, it } from 'vitest';
import { DEFAULT_API_TIMEOUT_MS, parseEnv } from './env';

describe('parseEnv', () => {
  it('deve ler a URL do BFF e o timeout informados', () => {
    const env = parseEnv({ VITE_API_BASE_URL: 'https://bff.test', VITE_API_TIMEOUT_MS: '5000' });

    expect(env).toEqual({ apiBaseUrl: 'https://bff.test', apiTimeoutMs: 5000 });
  });

  it('deve usar o timeout padrão quando ele está ausente ou é inválido', () => {
    expect(parseEnv({ VITE_API_BASE_URL: 'https://bff.test' }).apiTimeoutMs).toBe(
      DEFAULT_API_TIMEOUT_MS,
    );
    expect(
      parseEnv({ VITE_API_BASE_URL: 'https://bff.test', VITE_API_TIMEOUT_MS: 'abc' }).apiTimeoutMs,
    ).toBe(DEFAULT_API_TIMEOUT_MS);
    expect(
      parseEnv({ VITE_API_BASE_URL: 'https://bff.test', VITE_API_TIMEOUT_MS: '-1' }).apiTimeoutMs,
    ).toBe(DEFAULT_API_TIMEOUT_MS);
  });

  it.each([undefined, '', 'não é url'])('deve lançar erro claro quando a URL é %j', (value) => {
    expect(() => parseEnv({ VITE_API_BASE_URL: value })).toThrow(/VITE_API_BASE_URL/);
  });
});
