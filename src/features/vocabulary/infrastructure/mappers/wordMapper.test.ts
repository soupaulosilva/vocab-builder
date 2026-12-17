import { describe, expect, it } from 'vitest';
import { ValidationError } from '@/shared/errors';
import { toWords } from './wordMapper';

describe('toWords', () => {
  it('deve converter itens válidos em palavras, normalizando espaços', () => {
    const payload = [
      { word: ' bright ', description: 'Brilhante  e claro', useCase: 'A bright\nidea.' },
    ];

    expect(toWords(payload)).toEqual([
      { word: 'bright', description: 'Brilhante e claro', useCase: 'A bright idea.' },
    ]);
  });

  it('deve descartar itens incompletos ou com tipos errados', () => {
    const payload = [
      { word: 'calm', description: 'Calmo', useCase: 'Stay calm.' },
      { word: 'missing-use-case', description: 'Sem exemplo' },
      { word: 42, description: 'Número', useCase: 'x' },
      'texto solto',
      null,
    ];

    expect(toWords(payload).map((word) => word.word)).toEqual(['calm']);
  });

  it.each([{ error: 'Erro ao consultar o OpenAI' }, 'texto', null])(
    'deve lançar ValidationError quando a resposta não é lista: %j',
    (payload) => {
      expect(() => toWords(payload)).toThrow(ValidationError);
    },
  );

  it('deve lançar ValidationError quando nenhum item é válido', () => {
    expect(() => toWords([{ word: '' }])).toThrow(ValidationError);
  });
});
