import { CourseItem } from '@/types';

/**
 * CATÁLOGO DE CURSOS
 * Regra da escola: só o Intensivo de inglês para viagens mostra preço no site.
 * Nos demais cursos NÃO preencher `price`.
 */
export const coursesData: CourseItem[] = [
  {
    id: 'ingles-adultos-online',
    slug: 'ingles-adultos-online',
    title: 'Inglês para adultos online',
    language: 'Inglês',
    audience: 'A partir de 18 anos',
    format: 'Online',
    duration: 'Plano contínuo, mês a mês',
    workload: '1 a 5 vezes por semana (você escolhe)',
    features: [
      'Turmas reduzidas ou aulas 1 a 1 (particulares)',
      'Plano pedagógico sob medida para seu objetivo',
      'Material didático digital e interativo incluso',
      'Relatórios periódicos de evolução comunicativa',
      'Plantão de dúvidas direto com o professor via WhatsApp',
    ],
    highlight: true,
  },
  {
    id: 'ingles-adultos-presencial-sbc',
    slug: 'ingles-adultos-presencial',
    title: 'Inglês para adultos presencial em São Bernardo do Campo',
    language: 'Inglês',
    audience: 'A partir de 18 anos',
    format: 'Presencial (SBC)',
    duration: 'Plano contínuo, mês a mês',
    workload: '1 a 5 vezes por semana (você escolhe)',
    features: [
      'Aulas presenciais em São Bernardo do Campo',
      'Turmas reduzidas ou aulas 1 a 1 (particulares)',
      'Plano pedagógico sob medida para seu objetivo',
      'Relatórios periódicos de evolução comunicativa',
      'Plantão de dúvidas direto com o professor via WhatsApp',
    ],
    highlight: false,
  },
  {
    id: 'ingles-criancas-online',
    slug: 'ingles-criancas-online',
    title: 'Inglês para crianças online',
    language: 'Inglês',
    audience: 'Crianças e adolescentes',
    format: 'Online',
    duration: 'Plano contínuo, mês a mês',
    workload: '1 a 5 vezes por semana',
    features: [
      'Aulas lúdicas com jogos, músicas e histórias',
      'Turmas divididas por faixa etária ou aulas 1 a 1',
      'Comunicação direta com os pais sobre o desenvolvimento',
      'Material digital e interativo incluso',
    ],
    highlight: false,
  },
  {
    id: 'ingles-criancas-presencial-sbc',
    slug: 'ingles-criancas-presencial',
    title: 'Inglês para crianças presencial em São Bernardo do Campo',
    language: 'Inglês',
    audience: 'Crianças e adolescentes',
    format: 'Presencial (SBC)',
    duration: 'Plano contínuo, mês a mês',
    workload: '1 a 5 vezes por semana',
    features: [
      'O professor vai até o seu condomínio em São Bernardo do Campo',
      'Seus filhos aprendem sem sair de casa',
      'Turmas divididas por faixa etária',
      'Metodologia lúdica baseada em jogos, artes e conversação',
      'Comunicação direta com os pais sobre o desenvolvimento',
    ],
    highlight: false,
  },
  {
    id: 'outros-idiomas',
    slug: 'outros-idiomas',
    title: 'Outros idiomas',
    language: 'Espanhol, Francês, Italiano, Alemão, Português e Japonês',
    audience: 'Todas as idades',
    format: 'Online',
    duration: 'Plano contínuo, mês a mês',
    workload: '1 a 5 vezes por semana (você escolhe)',
    features: [
      'Espanhol, francês, italiano, alemão, japonês e português para estrangeiros',
      'Aulas online ou presenciais em São Bernardo do Campo',
      'Turmas reduzidas ou aulas 1 a 1 (particulares)',
      'Plano pedagógico sob medida para seu objetivo',
    ],
    highlight: false,
  },
  {
    id: 'intensivo-ingles-viagem',
    slug: 'intensivo-ingles-para-viagem',
    title: 'Curso intensivo de inglês para viagem',
    language: 'Inglês',
    audience: 'Adultos e famílias com viagem marcada',
    format: 'Online',
    duration: '12 horas (à disposição do aluno)',
    workload: 'Videoaulas gravadas: você assiste no seu ritmo',
    price: 'R$ 34,90',
    // TODO: trocar pelo link de checkout da Kiwify assim que a escola enviar.
    // Enquanto estiver vazio, o botão vira "Quero este curso" (WhatsApp).
    checkoutUrl: undefined,
    features: [
      'Check-in, imigração e alfândega',
      'Como pedir refeições, fazer compras e pedir descontos',
      'Hotel, transporte e como se localizar na cidade',
      'Como resolver imprevistos: mala perdida, atrasos e saúde',
      'Pause, faça os exercícios e volte quando quiser',
    ],
    highlight: true,
  },
];
