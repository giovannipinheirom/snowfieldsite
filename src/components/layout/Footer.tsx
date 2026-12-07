import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/content/site';
import { coursesData } from '@/content/cursos';
import { whatsappLink } from '@/lib/whatsapp';
import {
  Phone, 
  Mail, 
  Clock, 
  Globe2,
  ShieldCheck
} from 'lucide-react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-secondary-300 pt-16 pb-12 border-t border-secondary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Coluna 1: Sobre & Proposta */}
          <div className="space-y-4">
            <div className="inline-block bg-white rounded-xl px-4 py-2.5">
              <div className="relative w-44 h-14">
                <Image 
                  src="/logo.png" 
                  alt="Snowfield Languages" 
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>
            <p className="text-sm text-secondary-400 leading-relaxed">
              Escola de idiomas desde {siteConfig.sinceYear}. Aulas para todas as idades, online e em São Bernardo do Campo.
            </p>
          </div>

          {/* Coluna 2: Navegação & Programas */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base">
              Cursos
            </h4>
            <ul className="space-y-2 text-sm">
              {coursesData.map((course) => (
                <li key={course.slug}>
                  <Link href={`/cursos/${course.slug}`} className="hover:text-primary-400 transition-colors ">
                    <span>{course.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#traducoes" className="hover:text-primary-400 transition-colors ">
                  <span>Traduções de documentos</span>
                </Link>
              </li>
              <li>
                <Link href="/teste-de-nivel" className="text-primary-400 hover:text-primary-300 font-semibold transition-colors ">
                  <span>Teste de nível gratuito</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Idiomas */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base">
              Idiomas
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/idiomas/ingles" className="hover:text-primary-400 transition-colors ">
                  <span>Inglês</span>
                </Link>
              </li>
              <li>
                <Link href="/idiomas/espanhol" className="hover:text-primary-400 transition-colors ">
                  <span>Espanhol</span>
                </Link>
              </li>
              <li>
                <Link href="/idiomas/frances" className="hover:text-primary-400 transition-colors ">
                  <span>Francês</span>
                </Link>
              </li>
              <li>
                <Link href="/idiomas/alemao" className="hover:text-primary-400 transition-colors ">
                  <span>Alemão</span>
                </Link>
              </li>
              <li>
                <Link href="/idiomas/italiano" className="hover:text-primary-400 transition-colors ">
                  <span>Italiano</span>
                </Link>
              </li>
              <li>
                <Link href="/idiomas/portugues" className="hover:text-primary-400 transition-colors ">
                  <span>Português para estrangeiros</span>
                </Link>
              </li>
              <li>
                <Link href="/idiomas/japones" className="hover:text-primary-400 transition-colors ">
                  <span>Japonês</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Contatos & Horário */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base">
              Contato
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a 
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-400 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-primary-400 shrink-0" />
                  <span>{siteConfig.whatsapp.display}</span>
                </a>
              </li>
              <li>
                <a 
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-primary-400 transition-colors flex items-center gap-2 break-all"
                >
                  <Mail className="w-4 h-4 text-primary-400 shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a 
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-400 transition-colors flex items-center gap-2"
                >
                  <InstagramIcon className="w-4 h-4 text-primary-400 shrink-0" />
                  <span>{siteConfig.instagram.handle}</span>
                </a>
              </li>
              <li className="pt-1 text-xs text-secondary-400 flex items-start gap-2 bg-secondary-800/40 p-2.5 rounded-lg border border-secondary-700/40">
                <Clock className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-secondary-300 font-medium">Atendimento:</span>
                  <div className="mt-0.5">
                    {siteConfig.officeHours.days}, das {siteConfig.officeHours.time}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra Inferior com Direitos e LGPD */}
        <div className="border-t border-secondary-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary-500">
          <p>
            © 2026 {siteConfig.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link 
              href="/politica-de-privacidade" 
              className="hover:text-primary-400 transition-colors flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Política de privacidade</span>
            </Link>
            <Link 
              href="/contato" 
              className="hover:text-primary-400 transition-colors"
            >
              Fale conosco
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
