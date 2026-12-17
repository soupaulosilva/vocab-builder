/** Resposta HTTP fora da faixa 2xx. */
export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message = `Requisição falhou com status ${status}`) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

/** Falha de rede: sem conexão, DNS, CORS ou servidor inacessível. */
export class NetworkError extends Error {
  constructor(message = 'Não foi possível conectar ao servidor') {
    super(message);
    this.name = 'NetworkError';
  }
}

/** A resposta demorou mais que o tempo máximo configurado. */
export class TimeoutError extends Error {
  constructor(message = 'O servidor demorou demais para responder') {
    super(message);
    this.name = 'TimeoutError';
  }
}

/** A resposta chegou, mas não tem o formato esperado. */
export class ValidationError extends Error {
  constructor(message = 'A resposta do servidor veio em um formato inesperado') {
    super(message);
    this.name = 'ValidationError';
  }
}
