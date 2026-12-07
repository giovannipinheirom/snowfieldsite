import { TestQuestion } from '@/types';

type Level = TestQuestion['level'];
type Category = TestQuestion['category'];

/**
 * Atalho para escrever questões: as alternativas viram a, b, c, d
 * e `correct` é a letra da resposta certa.
 */
export function q(
  id: number,
  level: Level,
  category: Category,
  question: string,
  options: [string, string, string, string],
  correct: 'a' | 'b' | 'c' | 'd',
  readingPassage?: string,
): TestQuestion {
  const ids = ['a', 'b', 'c', 'd'];
  // Gira as alternativas conforme o número da questão, para a resposta certa
  // não cair sempre na mesma letra.
  const shift = id % 4;
  const rotated = options.map((_, i) => options[(i + shift) % 4]);
  const correctText = options[ids.indexOf(correct)];
  return {
    id,
    level,
    category,
    question,
    ...(readingPassage ? { readingPassage } : {}),
    options: rotated.map((text, i) => ({ id: ids[i], text })),
    correctOptionId: ids[rotated.indexOf(correctText)],
  };
}
