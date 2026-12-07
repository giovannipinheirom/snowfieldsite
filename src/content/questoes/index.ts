import { TestQuestion } from '@/types';
import { englishQuestions } from './ingles';
import { spanishQuestions } from './espanhol';
import { frenchQuestions } from './frances';
import { italianQuestions } from './italiano';
import { germanQuestions } from './alemao';
import { portugueseQuestions } from './portugues';
import { japaneseQuestions } from './japones';

export interface LevelTest {
  /** mesmo slug usado em /idiomas/[slug] */
  slug: string;
  /** nome do idioma como aparece no site */
  name: string;
  questions: TestQuestion[];
}

export const levelTests: LevelTest[] = [
  { slug: 'ingles', name: 'Inglês', questions: englishQuestions },
  { slug: 'espanhol', name: 'Espanhol', questions: spanishQuestions },
  { slug: 'frances', name: 'Francês', questions: frenchQuestions },
  { slug: 'italiano', name: 'Italiano', questions: italianQuestions },
  { slug: 'alemao', name: 'Alemão', questions: germanQuestions },
  { slug: 'portugues', name: 'Português', questions: portugueseQuestions },
  { slug: 'japones', name: 'Japonês', questions: japaneseQuestions },
];

export function getLevelTest(slug: string): LevelTest | undefined {
  return levelTests.find((t) => t.slug === slug);
}
