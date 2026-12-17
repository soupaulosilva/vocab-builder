import { HttpError, NetworkError, TimeoutError, ValidationError } from '@/shared/errors';
import { HTTP_STATUS_TOO_MANY_REQUESTS } from '@/shared/http';

export function isRateLimitError(error: unknown): boolean {
  return error instanceof HttpError && error.status === HTTP_STATUS_TOO_MANY_REQUESTS;
}

/** Converte o erro técnico numa mensagem para a pessoa que usa o app. */
export function getErrorMessage(error: unknown): string {
  if (isRateLimitError(error)) {
    return 'Limite de consultas atingido. Tente de novo em alguns minutos.';
  }

  if (error instanceof TimeoutError) {
    return 'O servidor demorou para responder. Ele pode estar acordando; tente de novo.';
  }

  if (error instanceof NetworkError) {
    return 'Sem conexão com o servidor. Verifique sua internet e tente de novo.';
  }

  if (error instanceof ValidationError) {
    return 'As palavras vieram em um formato inesperado. Tente gerar outra rodada.';
  }

  return 'Não foi possível carregar as palavras. Tente de novo.';
}
