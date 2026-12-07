import React from 'react';
import { whatsappLink } from '@/lib/whatsapp';
import { FileText, MessageCircle } from 'lucide-react';

export const TRANSLATIONS_WA_MESSAGE = 'Olá! Gostaria de um orçamento para tradução de documentos.';

export const TranslationsStrip: React.FC = () => {
  return (
    <section id="traducoes" className="py-10 bg-primary-50/60 border-b border-secondary-100 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
        <div className="flex items-center gap-4">
          <FileText className="hidden sm:block w-10 h-10 text-primary-600 shrink-0" aria-hidden />
          <div>
            <h2 className="text-2xl font-extrabold text-secondary-900">Traduções de documentos</h2>
            <p className="text-secondary-600">Também fazemos traduções. Entre em contato!</p>
          </div>
        </div>
        <a
          href={whatsappLink(TRANSLATIONS_WA_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-xl transition-colors shrink-0"
        >
          <MessageCircle className="w-5 h-5 fill-white/20" />
          Entrar em contato
        </a>
      </div>
    </section>
  );
};
