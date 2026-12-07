import React from 'react';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { LevelTestWizard } from '@/components/test/LevelTestWizard';
import { LevelTestLanguagePicker } from '@/components/test/LevelTestLanguagePicker';
import { getLevelTest, levelTests } from '@/content/questoes';

interface Props {
  params: Promise<{ idioma: string }>;
}

export async function generateStaticParams() {
  return levelTests.filter((t) => t.slug !== 'ingles').map((t) => ({ idioma: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma } = await params;
  const test = getLevelTest(idioma);
  if (!test) return { title: 'Teste não encontrado' };
  return {
    title: `Teste de nível de ${test.name} online gratuito | Snowfield Languages`,
    description: `Descubra seu nível de ${test.name.toLowerCase()} de A1 a C1 com um teste rápido e gratuito.`,
  };
}

export default async function TesteDeNivelIdiomaPage({ params }: Props) {
  const { idioma } = await params;
  if (idioma === 'ingles') redirect('/teste-de-nivel');
  const test = getLevelTest(idioma);
  if (!test) notFound();

  return (
    <div className="bg-secondary-50 min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-secondary-900 tracking-tight">
            Teste de nível de {test.name.toLowerCase()}
          </h1>
          <p className="text-sm sm:text-base text-secondary-600 max-w-xl mx-auto">
            São {test.questions.length} questões de múltipla escolha, do nível A1 ao C1. Leva uns 10 minutos e o progresso fica salvo.
          </p>
          <LevelTestLanguagePicker current={test.slug} />
        </div>

        <LevelTestWizard languageSlug={test.slug} />
      </div>
    </div>
  );
}
