import React from 'react';
import Link from 'next/link';
import { levelTests } from '@/content/questoes';

/** Lista de idiomas com teste de nível, destacando o atual. */
export const LevelTestLanguagePicker: React.FC<{ current: string }> = ({ current }) => (
  <nav aria-label="Escolha o idioma do teste" className="flex flex-wrap justify-center gap-2 pt-2">
    {levelTests.map((t) => {
      const href = t.slug === 'ingles' ? '/teste-de-nivel' : `/teste-de-nivel/${t.slug}`;
      const active = t.slug === current;
      return (
        <Link
          key={t.slug}
          href={href}
          aria-current={active ? 'page' : undefined}
          className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
            active
              ? 'bg-primary-600 border-primary-600 text-white'
              : 'bg-white border-secondary-200 text-secondary-700 hover:border-primary-400'
          }`}
        >
          {t.name}
        </Link>
      );
    })}
  </nav>
);
