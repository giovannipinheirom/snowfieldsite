import { TestQuestion } from '@/types';
import { q } from './_helper';

// REVISAR COM A EQUIPE PEDAGÓGICA
// Teste de nível de Francês: 20 questões, 4 por nível (A1 a C1).
export const frenchQuestions: TestQuestion[] = [
  q(1, 'A1', 'grammar', 'Je ______ brésilien.', ['es', 'suis', 'est', 'être'], 'b'),
  q(2, 'A1', 'grammar', 'Comment tu t’______ ?', ['appelle', 'appelles', 'appelons', 'appeler'], 'b'),
  q(3, 'A1', 'vocabulary', 'Le contraire de « grand » est :', ['petit', 'gros', 'long', 'haut'], 'a'),
  q(4, 'A1', 'grammar', 'Nous ______ à Paris.', ['habite', 'habitez', 'habitons', 'habitent'], 'c'),

  q(5, 'A2', 'grammar', 'Hier, je ______ au cinéma.', ['vais', 'suis allé', 'ai allé', 'irai'], 'b'),
  q(6, 'A2', 'grammar', 'Il n’y a ______ pain à la maison.', ['pas de', 'pas du', 'pas le', 'pas un'], 'a'),
  q(7, 'A2', 'vocabulary', 'Au restaurant, pour payer : « L’______, s’il vous plaît ! »', ['addition', 'menu', 'entrée', 'serveur'], 'a'),
  q(8, 'A2', 'grammar', 'Quand j’étais petit, je ______ au foot tous les week-ends.', ['jouais', 'ai joué', 'joue', 'jouerai'], 'a'),

  q(9, 'B1', 'grammar', 'Si j’avais de l’argent, je ______ un grand voyage.', ['fais', 'ferai', 'ferais', 'ai fait'], 'c'),
  q(10, 'B1', 'grammar', 'Il faut que tu ______ tes devoirs.', ['fais', 'fasses', 'feras', 'faire'], 'b'),
  q(11, 'B1', 'vocabulary', '« Avoir le cafard » signifie :', ['avoir faim', 'être triste', 'avoir peur', 'être en colère'], 'b'),
  q(12, 'B1', 'reading', 'Comment Paul va-t-il au travail aujourd’hui ?', ['En tram', 'En voiture', 'À vélo', 'Il ne va pas au travail'], 'c',
    'Paul travaille dans une banque à Lyon. D’habitude, il prend le tram pour aller au travail, mais aujourd’hui il y a une grève des transports. Il a donc décidé d’y aller à vélo.'),

  q(13, 'B2', 'grammar', 'Bien qu’il ______ malade, il est venu à la réunion.', ['est', 'soit', 'était', 'sera'], 'b'),
  q(14, 'B2', 'grammar', 'C’est le livre ______ je t’ai parlé.', ['que', 'dont', 'où', 'lequel'], 'b'),
  q(15, 'B2', 'grammar', 'Je regrette que vous ne ______ pas venir.', ['pouvez', 'pourrez', 'puissiez', 'pouviez'], 'c'),
  q(16, 'B2', 'vocabulary', '« Poser un lapin » à quelqu’un signifie :', ['lui offrir un cadeau', 'ne pas venir au rendez-vous', 'lui faire peur', 'l’aider à déménager'], 'b'),

  q(17, 'C1', 'grammar', 'S’il avait su, il ______ autrement.', ['agirait', 'aurait agi', 'avait agi', 'agissait'], 'b'),
  q(18, 'C1', 'grammar', 'Il est parti sans que personne ne s’en ______.', ['aperçoit', 'aperçoive', 'apercevait', 'est aperçu'], 'b'),
  q(19, 'C1', 'vocabulary', '« Avoir du pain sur la planche » signifie :', ['avoir beaucoup de travail', 'être riche', 'avoir faim', 'être en retard'], 'a'),
  q(20, 'C1', 'reading', 'Selon le texte, quel est un risque du télétravail ?', ['Il est forcément provisoire', 'Il peut provoquer de l’épuisement sans limites claires', 'Il réduit les salaires', 'Les entreprises l’abandonnent'], 'b',
    'Si le télétravail a d’abord été perçu comme une mesure provisoire, il s’est durablement installé dans de nombreuses entreprises. Toutefois, plusieurs études soulignent qu’en l’absence de limites claires entre vie privée et vie professionnelle, il peut entraîner un allongement du temps de travail et un épuisement accru.'),
];
