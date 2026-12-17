// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { HttpError, ValidationError } from '@/shared/errors';
import { createHttpClient } from '@/shared/http';
import { server } from '@/shared/testing';
import { askFailsWithStatus, askReturns, TEST_API_BASE_URL } from '../../testing/wordHandlers';
import { createHttpWordRepository } from './httpWordRepository';

const TIMEOUT_MS = 1000;

function makeRepository(): ReturnType<typeof createHttpWordRepository> {
  return createHttpWordRepository(
    createHttpClient({ baseUrl: TEST_API_BASE_URL, timeoutMs: TIMEOUT_MS }),
  );
}

describe('createHttpWordRepository', () => {
  it('deve buscar GET /ask e devolver as palavras já convertidas', async () => {
    server.use(
      askReturns([
        { word: 'resilient', description: 'Resiliente', useCase: 'She stayed resilient.' },
      ]),
    );

    const words = await makeRepository().getWords();

    expect(words).toEqual([
      { word: 'resilient', description: 'Resiliente', useCase: 'She stayed resilient.' },
    ]);
  });

  it('deve propagar HttpError quando o BFF responde 429', async () => {
    server.use(askFailsWithStatus(429));

    await expect(makeRepository().getWords()).rejects.toBeInstanceOf(HttpError);
  });

  it('deve lançar ValidationError quando o BFF responde fora do formato', async () => {
    server.use(askReturns({ unexpected: true }));

    await expect(makeRepository().getWords()).rejects.toBeInstanceOf(ValidationError);
  });
});
