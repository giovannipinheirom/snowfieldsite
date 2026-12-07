import React from 'react';
import type { Metadata } from 'next';
import { whatsappLink } from '@/lib/whatsapp';
import { coursesData } from '@/content/cursos';
import { 
  Plane, 
  Luggage, 
  UtensilsCrossed, 
  Hotel, 
  MapPin, 
  AlertTriangle, 
  MessageCircle, 
  CheckCircle2,
  BookOpen,
  ShoppingBag
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Intensivo de Inglês para viagens | destrave seu embarque',
  description: 'Curso intensivo de inglês para viagem em videoaulas: 12 horas à sua disposição para aprender a se comunicar em aeroportos, hotéis, restaurantes e emergências.',
};

export default function IntensivoViagensPage() {
  const course = coursesData.find((c) => c.id === 'intensivo-ingles-viagem')!;
  const buyUrl = course.checkoutUrl || whatsappLink('Olá! Quero comprar o Curso intensivo de inglês para viagem.');
  const modules = [
    {
      title: '1. No aeroporto & imigração',
      desc: 'Check-in, despacho de bagagem, perguntas frequentes do agente de alfândega/imigração e como responder com tranquilidade.',
      icon: <Luggage className="w-6 h-6 text-primary-600" />,
    },
    {
      title: '2. Hotel & hospedagem',
      desc: 'Como fazer check-in/out, pedir toalhas extras, relatar problemas no quarto, perguntar sobre café da manhã e passeios.',
      icon: <Hotel className="w-6 h-6 text-primary-600" />,
    },
    {
      title: '3. Restaurantes & cafeterias',
      desc: 'Como ler o cardápio com segurança, pedir água sem gás, solicitar a conta (the check, please) e informar restrições alimentares.',
      icon: <UtensilsCrossed className="w-6 h-6 text-primary-600" />,
    },
    {
      title: '4. Como se locomover',
      desc: 'Comprar bilhetes de metrô e trem, pedir táxi ou Uber, pedir orientações na rua e não se perder em grandes cidades.',
      icon: <MapPin className="w-6 h-6 text-primary-600" />,
    },
    {
      title: '5. Compras & lojas',
      desc: 'Tamanhos de roupas, pedir para experimentar no provador, perguntar preços, pedir descontos e efetuar pagamentos.',
      icon: <ShoppingBag className="w-6 h-6 text-primary-600" />,
    },
    {
      title: '6. Farmácia & emergências',
      desc: 'Como descrever sintomas simples (dor de cabeça, febre, mal-estar), comprar remédios e solicitar auxílio médico ou consular.',
      icon: <AlertTriangle className="w-6 h-6 text-primary-600" />,
    },
  ];

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h1 className="text-3xl sm:text-5xl font-black text-secondary-900 tracking-tight">
            Curso intensivo de inglês para viagem
          </h1>
          <p className="text-base sm:text-lg text-secondary-600 leading-relaxed">
            Viagem marcada? São {course.duration}: você assiste às aulas, pausa, faz os exercícios e volta quando quiser. Sem ficar preso em gramática.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all"
            >
              <span>Comprar agora por {course.price}</span>
            </a>
            <a
              href={whatsappLink('Olá! Tenho dúvidas sobre o Curso intensivo de inglês para viagem.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary-900 hover:bg-secondary-800 text-white font-bold py-3.5 px-6 rounded-xl transition-colors"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>Tirar dúvidas com o coordenador</span>
            </a>
          </div>
        </div>

        {/* Módulos Práticos de Situação Real */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-secondary-900">
              O que você aprende no curso intensivo?
            </h2>
            <p className="text-sm text-secondary-600 mt-2">
              Módulos pensados para dar autonomia imediata a qualquer viajante:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((m, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-secondary-50 border border-secondary-200/80 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-secondary-900 mb-2">
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary-600 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compra */}
        <div className="max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl bg-secondary-900 text-white text-center space-y-5">
          <h3 className="text-2xl sm:text-3xl font-black">{course.title}</h3>
          <p className="text-sm text-secondary-300">{course.duration} • {course.workload}</p>
          <div className="text-4xl font-black text-primary-300">{course.price}</div>
          <a
            href={buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-colors text-base"
          >
            Comprar agora
          </a>
        </div>
      </div>
    </div>
  );
}
