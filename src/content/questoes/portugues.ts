import { TestQuestion } from '@/types';
import { q } from './_helper';

// REVISAR COM A EQUIPE PEDAGÓGICA
// Teste de nível de Português para estrangeiros: 20 questões, 4 por nível (A1 a C1).
export const portugueseQuestions: TestQuestion[] = [
  q(1, 'A1', 'grammar', 'Eu ______ do Japão.', ['sou', 'é', 'está', 'estou'], 'a'),
  q(2, 'A1', 'grammar', 'Como você se ______?', ['chama', 'chamo', 'chamam', 'chamar'], 'a'),
  q(3, 'A1', 'vocabulary', 'O contrário de “quente” é:', ['frio', 'alto', 'caro', 'longe'], 'a'),
  q(4, 'A1', 'grammar', 'Nós ______ em São Paulo.', ['moro', 'moramos', 'moram', 'mora'], 'b'),

  q(5, 'A2', 'grammar', 'Ontem eu ______ ao cinema com meus amigos.', ['vou', 'fui', 'ia', 'irei'], 'b'),
  q(6, 'A2', 'grammar', 'Hoje eu ______ muito cansado.', ['sou', 'estou', 'é', 'tenho'], 'b'),
  q(7, 'A2', 'vocabulary', 'Na padaria: “Me vê dois ______ de queijo, por favor.”', ['pães', 'pãos', 'pãoes', 'pão'], 'a'),
  q(8, 'A2', 'grammar', 'Quando eu era criança, ______ futebol todos os dias.', ['joguei', 'jogava', 'jogo', 'jogarei'], 'b'),

  q(9, 'B1', 'grammar', 'Se eu tivesse tempo, ______ mais.', ['viajo', 'viajarei', 'viajaria', 'viajei'], 'c'),
  q(10, 'B1', 'grammar', 'Espero que você ______ bem na prova.', ['vai', 'vá', 'foi', 'iria'], 'b'),
  q(11, 'B1', 'vocabulary', '“Pagar mico” significa:', ['passar vergonha', 'pagar uma dívida', 'comprar um animal', 'ganhar dinheiro'], 'a'),
  q(12, 'B1', 'reading', 'Como Ana provavelmente vai ao trabalho hoje?', ['De carona', 'De ônibus', 'A pé', 'De metrô'], 'b',
    'Ana trabalha numa empresa em São Bernardo do Campo. Normalmente ela vai de ônibus, mas quando chove ela prefere pegar carona com o vizinho. Hoje está fazendo sol.'),

  q(13, 'B2', 'grammar', 'Quando você ______ em casa, me ligue.', ['chega', 'chegar', 'chegou', 'chegasse'], 'b'),
  q(14, 'B2', 'grammar', 'Embora ______ cansado, ele foi à festa.', ['estava', 'estivesse', 'está', 'estará'], 'b'),
  q(15, 'B2', 'grammar', 'É importante nós ______ cedo amanhã.', ['chegamos', 'chegarmos', 'chegaremos', 'chegássemos'], 'b'),
  q(16, 'B2', 'vocabulary', '“Ficar de molho” significa:', ['ficar em repouso para se recuperar', 'fazer molho de tomate', 'tomar banho de chuva', 'ficar com raiva'], 'a'),

  q(17, 'C1', 'grammar', 'Se você ______ estudado mais, teria passado na prova.', ['tem', 'tivesse', 'terá', 'teria'], 'b'),
  q(18, 'C1', 'grammar', 'Mal ______ em casa, começou a chover.', ['chego', 'cheguei', 'chegasse', 'chegaria'], 'b'),
  q(19, 'C1', 'vocabulary', '“Chutar o balde” significa:', ['perder a paciência e desistir de tudo', 'jogar futebol', 'limpar a casa', 'ter sorte'], 'a'),
  q(20, 'C1', 'reading', 'Segundo o texto, qual é um risco do trabalho remoto?', ['Diminui a produtividade', 'Pode aumentar o esgotamento se não houver limites claros', 'É sempre temporário', 'As empresas estão abandonando o modelo'], 'b',
    'O trabalho remoto, que no início foi apresentado como uma solução temporária, consolidou-se em muitas empresas. No entanto, vários estudos alertam que, sem limites claros entre a vida pessoal e a profissional, ele pode levar a jornadas mais longas e a um esgotamento maior.'),
];
