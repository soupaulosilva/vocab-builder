import { ValidationError } from '@/shared/errors';
import { isNonEmptyString, normalizeText } from '@/shared/utils';
import type { Word } from '../../domain';
import type { WordDto } from '../dtos/wordDto';

function isWordDto(value: unknown): value is WordDto {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toWord(dto: WordDto): Word | null {
  const { word, description, useCase } = dto;

  if (!(isNonEmptyString(word) && isNonEmptyString(description) && isNonEmptyString(useCase))) {
    return null;
  }

  return {
    word: normalizeText(word),
    description: normalizeText(description),
    useCase: normalizeText(useCase),
  };
}

/**
 * Converte a resposta do BFF em entidades do domínio.
 * O JSON é gerado por um modelo de linguagem, então itens incompletos são descartados.
 */
export function toWords(payload: unknown): Word[] {
  if (!Array.isArray(payload)) {
    throw new ValidationError('A resposta do servidor deveria ser uma lista de palavras');
  }

  const words = payload
    .filter(isWordDto)
    .map(toWord)
    .filter((word): word is Word => word !== null);

  if (words.length === 0) {
    throw new ValidationError('O servidor não devolveu nenhuma palavra válida');
  }

  return words;
}
