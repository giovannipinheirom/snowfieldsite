import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { whatsappLink } from '@/lib/whatsapp';
import { historyIntro, historyMission, historyTimeline, allLanguages } from '@/content/historia';
import { TeamSection } from '@/components/home/TeamSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sobre a Snowfield Languages | nossa história desde 2019',
  description:
    'Conheça a história da Snowfield Languages: das aulas de inglês para negócios em empresas como a Serasa Experian às aulas em condomínios de São Bernardo do Campo. Conheça também nossa equipe.',
};

export default function SobrePage() {
  return (
    <div className="bg-white">
      {/* Topo */}
      <section className="relative overflow-hidden bg-white py-14 sm:py-20 border-b border-secondary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-5xl font-black text-secondary-900 tracking-tight leading-tight">
              Uma escola feita para pessoas reais.
            </h1>
            {historyIntro.map((p) => (
              <p key={p} className="text-base sm:text-lg text-secondary-600 leading-relaxed">
                {p}
              </p>
            ))}
            <p className="font-hand text-3xl text-primary-600 -rotate-1">{historyMission}</p>
          </div>

          <div className="relative h-[380px] sm:h-[440px]">
            <figure className="absolute top-0 left-0 w-[68%] bg-white p-3 pb-11 rounded-md shadow-lg -rotate-3">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <Image src="/fotos/equipe-sorrisos.jpg" alt="Equipe da Snowfield Languages" fill sizes="(max-width: 1024px) 70vw, 35vw" className="object-cover object-top" />
              </div>
              <figcaption className="absolute bottom-2 left-0 right-0 text-center font-hand text-2xl text-secondary-700">
                a equipe
              </figcaption>
            </figure>
            <figure className="absolute bottom-0 right-0 w-[52%] bg-white p-3 pb-11 rounded-md shadow-lg rotate-3">
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
                <Image src="/fotos/teacher-pri-turma.jpg" alt="Teacher Pri com uma turma de crianças" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover object-top" />
              </div>
              <figcaption className="absolute bottom-2 left-0 right-0 text-center font-hand text-2xl text-secondary-700">
                teacher Pri com uma turma
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Linha do tempo */}
      <section className="py-16 sm:py-24 border-b border-secondary-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary-900 tracking-tight">
              Como a Snowfield cresceu
            </h2>
          </div>

          <ol className="relative border-l-2 border-dashed border-primary-200 ml-4 sm:ml-8 space-y-12">
            {historyTimeline.map((item) => (
              <li key={item.year} className="relative pl-8 sm:pl-12">
                <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-white" />
                <span className="font-hand text-3xl text-primary-600 leading-none">{item.year}</span>
                <h3 className="text-xl font-bold text-secondary-900 mt-1">{item.title}</h3>
                <p className="mt-2 text-secondary-600 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 items-start">
            <figure className="relative rounded-2xl overflow-hidden shadow-lg max-w-sm mx-auto md:max-w-none w-full">
              <Image src="/fotos/aula-japones-online.jpg" alt="Aluno de japonês com o prato que preparou na aula de culinária" width={222} height={328} sizes="(max-width: 768px) 100vw, 33vw" className="w-full h-auto" />
              <figcaption className="absolute bottom-3 left-3 bg-white/95 rounded-xl px-3 py-0.5 font-hand text-xl text-secondary-800 shadow -rotate-1">
                aula de japonês: culinária
              </figcaption>
            </figure>
            <figure className="relative rounded-2xl overflow-hidden shadow-lg">
              <Image src="/fotos/bastidores-atendimento.jpg" alt="Coordenadora da Snowfield atendendo pais de alunos" width={850} height={630} sizes="(max-width: 768px) 100vw, 66vw" className="w-full h-auto" />
              <figcaption className="absolute bottom-3 left-3 bg-white/95 rounded-xl px-3 py-0.5 font-hand text-xl text-secondary-800 shadow rotate-1">
                bastidores
              </figcaption>
            </figure>
          </div>

          <p className="mt-10 text-center text-secondary-600">Idiomas que ensinamos hoje: {allLanguages.join(', ').replace(/, ([^,]*)$/, ' e $1')}.</p>
        </div>
      </section>

      <TeamSection id="equipe" showLink={false} />
      <TestimonialsSection />

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="text-center max-w-xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900">Venha fazer parte da nossa história</h2>
          <p className="text-sm sm:text-base text-secondary-600">
            Conte o que você quer aprender e a gente indica a turma ideal para você ou sua família.
          </p>
          <a
            href={whatsappLink('Olá! Li a página Sobre da Snowfield Languages e gostaria de conversar com vocês!')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all"
          >
            <MessageCircle className="w-5 h-5 fill-white/20" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
