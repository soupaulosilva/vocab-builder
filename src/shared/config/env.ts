export const DEFAULT_API_TIMEOUT_MS = 60_000;

export interface RawEnv {
  readonly VITE_API_BASE_URL?: string | undefined;
  readonly VITE_API_TIMEOUT_MS?: string | undefined;
}

export interface AppEnv {
  readonly apiBaseUrl: string;
  readonly apiTimeoutMs: number;
}

function parseTimeout(rawTimeout: string | undefined): number {
  const timeout = Number(rawTimeout);

  return Number.isInteger(timeout) && timeout > 0 ? timeout : DEFAULT_API_TIMEOUT_MS;
}

/** Lê e valida as variáveis de ambiente. Único ponto do app que conhece `import.meta.env`. */
export function parseEnv(raw: RawEnv): AppEnv {
  const apiBaseUrl = raw.VITE_API_BASE_URL?.trim() ?? '';

  if (!URL.canParse(apiBaseUrl)) {
    throw new Error(
      'VITE_API_BASE_URL ausente ou inválida. Copie .env.example para .env.local ou configure a variável no Netlify.',
    );
  }

  return {
    apiBaseUrl,
    apiTimeoutMs: parseTimeout(raw.VITE_API_TIMEOUT_MS),
  };
}
