import { HttpResponse, http, type JsonBodyType } from 'msw';
import { ASK_PATH } from '../infrastructure';

export const TEST_API_BASE_URL = 'https://bff.test';
export const TEST_ASK_URL = `${TEST_API_BASE_URL}${ASK_PATH}`;

export function askReturns(body: JsonBodyType): ReturnType<typeof http.get> {
  return http.get(TEST_ASK_URL, () => HttpResponse.json(body));
}

export function askFailsWithStatus(status: number): ReturnType<typeof http.get> {
  return http.get(TEST_ASK_URL, () =>
    HttpResponse.json({ error: 'Erro ao consultar o OpenAI' }, { status }),
  );
}

export function askFailsWithNetworkError(): ReturnType<typeof http.get> {
  return http.get(TEST_ASK_URL, () => HttpResponse.error());
}

export function askReturnsInvalidJson(): ReturnType<typeof http.get> {
  return http.get(
    TEST_ASK_URL,
    () => new HttpResponse('isto não é json', { headers: { 'content-type': 'application/json' } }),
  );
}
