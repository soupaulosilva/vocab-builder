// @vitest-environment node
import { delay, HttpResponse, http } from 'msw';
import { describe, expect, it } from 'vitest';
import { HttpError, NetworkError, TimeoutError, ValidationError } from '@/shared/errors';
import { server } from '@/shared/testing';
import { createHttpClient } from './httpClient';

const BASE_URL = 'https://api.test';
const TIMEOUT_MS = 50;
const SLOW_RESPONSE_MS = 200;

function makeClient(baseUrl = BASE_URL): ReturnType<typeof createHttpClient> {
  return createHttpClient({ baseUrl, timeoutMs: TIMEOUT_MS });
}

describe('createHttpClient', () => {
  it('deve devolver o JSON da resposta em caso de sucesso', async () => {
    server.use(http.get(`${BASE_URL}/ask`, () => HttpResponse.json([{ word: 'ok' }])));

    const body = await makeClient().getJson('/ask');

    expect(body).toEqual([{ word: 'ok' }]);
  });

  it('deve montar a URL sem barras duplicadas ou faltando', async () => {
    server.use(http.get(`${BASE_URL}/ask`, () => HttpResponse.json({ ok: true })));

    await expect(makeClient(`${BASE_URL}/`).getJson('ask')).resolves.toEqual({ ok: true });
  });

  it.each([429, 500])('deve lançar HttpError com o status %i', async (status) => {
    server.use(http.get(`${BASE_URL}/ask`, () => HttpResponse.json({}, { status })));

    const request = makeClient().getJson('/ask');

    await expect(request).rejects.toBeInstanceOf(HttpError);
    await expect(request).rejects.toMatchObject({ status });
  });

  it('deve lançar NetworkError quando a rede falha', async () => {
    server.use(http.get(`${BASE_URL}/ask`, () => HttpResponse.error()));

    await expect(makeClient().getJson('/ask')).rejects.toBeInstanceOf(NetworkError);
  });

  it('deve lançar ValidationError quando o corpo não é JSON', async () => {
    server.use(http.get(`${BASE_URL}/ask`, () => new HttpResponse('texto puro')));

    await expect(makeClient().getJson('/ask')).rejects.toBeInstanceOf(ValidationError);
  });

  it('deve lançar TimeoutError quando o servidor passa do tempo máximo', async () => {
    server.use(
      http.get(`${BASE_URL}/ask`, async () => {
        await delay(SLOW_RESPONSE_MS);
        return HttpResponse.json([]);
      }),
    );

    await expect(makeClient().getJson('/ask')).rejects.toBeInstanceOf(TimeoutError);
  });

  it('deve repassar o cancelamento pedido por quem chamou, sem convertê-lo em erro de rede', async () => {
    server.use(
      http.get(`${BASE_URL}/ask`, async () => {
        await delay(SLOW_RESPONSE_MS);
        return HttpResponse.json([]);
      }),
    );
    const controller = new AbortController();
    const client = createHttpClient({ baseUrl: BASE_URL, timeoutMs: SLOW_RESPONSE_MS * 10 });

    const request = client.getJson('/ask', { signal: controller.signal });
    controller.abort();

    await expect(request).rejects.not.toBeInstanceOf(NetworkError);
  });
});
