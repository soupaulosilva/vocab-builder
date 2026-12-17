import { HttpError, NetworkError, TimeoutError, ValidationError } from '@/shared/errors';

export interface HttpRequestOptions {
  readonly signal?: AbortSignal;
}

export interface HttpClient {
  /** Faz um GET e devolve o JSON da resposta sem tipo, para ser validado por quem chamou. */
  getJson(path: string, options?: HttpRequestOptions): Promise<unknown>;
}

export interface HttpClientConfig {
  readonly baseUrl: string;
  readonly timeoutMs: number;
  readonly fetchFn?: typeof fetch;
}

function buildUrl(baseUrl: string, path: string): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
}

function combineSignals(timeoutSignal: AbortSignal, externalSignal?: AbortSignal): AbortSignal {
  if (externalSignal === undefined) {
    return timeoutSignal;
  }

  return AbortSignal.any([timeoutSignal, externalSignal]);
}

function toAppError(
  error: unknown,
  timeoutSignal: AbortSignal,
  externalSignal?: AbortSignal,
): unknown {
  if (error instanceof HttpError || error instanceof ValidationError) {
    return error;
  }

  if (timeoutSignal.aborted) {
    return new TimeoutError();
  }

  // Cancelamento pedido por quem chamou (ex.: TanStack Query ao desmontar): repassa o erro original.
  if (externalSignal?.aborted === true) {
    return error;
  }

  return new NetworkError();
}

export function createHttpClient(config: HttpClientConfig): HttpClient {
  const fetchFn = config.fetchFn ?? globalThis.fetch.bind(globalThis);

  async function getJson(path: string, options: HttpRequestOptions = {}): Promise<unknown> {
    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => {
      timeoutController.abort();
    }, config.timeoutMs);

    try {
      const response = await fetchFn(buildUrl(config.baseUrl, path), {
        method: 'GET',
        headers: { accept: 'application/json' },
        signal: combineSignals(timeoutController.signal, options.signal),
      });

      if (!response.ok) {
        throw new HttpError(response.status);
      }

      try {
        const body: unknown = await response.json();
        return body;
      } catch {
        throw new ValidationError('A resposta do servidor não é um JSON válido');
      }
    } catch (error) {
      throw toAppError(error, timeoutController.signal, options.signal);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return { getJson };
}
