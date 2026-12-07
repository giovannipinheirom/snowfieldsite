import { TestQuestion } from '@/types';
import { q } from './_helper';

// REVISAR COM A EQUIPE PEDAGÓGICA
// Teste de nível de Italiano: 20 questões, 4 por nível (A1 a C1).
export const italianQuestions: TestQuestion[] = [
  q(1, 'A1', 'grammar', 'Io ______ brasiliano.', ['sei', 'sono', 'è', 'siamo'], 'b'),
  q(2, 'A1', 'grammar', 'Come ti ______?', ['chiami', 'chiamo', 'chiama', 'chiamate'], 'a'),
  q(3, 'A1', 'vocabulary', 'Il contrario di «caldo» è:', ['freddo', 'alto', 'caro', 'lontano'], 'a'),
  q(4, 'A1', 'grammar', 'Noi ______ a Roma.', ['abito', 'abitiamo', 'abitano', 'abiti'], 'b'),

  q(5, 'A2', 'grammar', 'Ieri ______ al cinema con gli amici.', ['vado', 'sono andato', 'ho andato', 'andrò'], 'b'),
  q(6, 'A2', 'grammar', '______ studenti sono in classe.', ['I', 'Gli', 'Le', 'Lo'], 'b'),
  q(7, 'A2', 'vocabulary', 'Al ristorante, per pagare: «Il ______, per favore!»', ['conto', 'menù', 'tavolo', 'cameriere'], 'a'),
  q(8, 'A2', 'grammar', 'Da bambino, ______ a calcio ogni giorno.', ['giocavo', 'ho giocato', 'gioco', 'giocherò'], 'a'),

  q(9, 'B1', 'grammar', 'Se avessi tempo, ______ in Italia.', ['vado', 'andrò', 'andrei', 'sono andato'], 'c'),
  q(10, 'B1', 'grammar', 'Penso che lui ______ ragione.', ['ha', 'abbia', 'avrà', 'aveva'], 'b'),
  q(11, 'B1', 'vocabulary', '«In bocca al lupo!» si dice per:', ['augurare buona fortuna', 'insultare qualcuno', 'ringraziare', 'salutare la sera'], 'a'),
  q(12, 'B1', 'reading', 'Perché Giulia va al lavoro a piedi oggi?', ['Perché le piace camminare', 'Perché c’è sciopero della metropolitana', 'Perché ha perso la metro', 'Perché lavora da casa'], 'b',
    'Giulia lavora in un’agenzia di viaggi a Milano. Di solito va al lavoro in metropolitana, ma oggi c’è sciopero e ha deciso di andare a piedi, perché l’ufficio è vicino a casa.'),

  q(13, 'B2', 'grammar', 'Benché ______ stanco, è venuto alla festa.', ['è', 'fosse', 'era', 'sarà'], 'b'),
  q(14, 'B2', 'grammar', 'Il libro di ______ ti ho parlato è molto interessante.', ['che', 'cui', 'quale', 'chi'], 'b'),
  q(15, 'B2', 'grammar', 'Mi ha chiesto di ______ il rapporto entro lunedì.', ['mando', 'mandare', 'mandassi', 'manderei'], 'b'),
  q(16, 'B2', 'vocabulary', '«Essere al verde» significa:', ['essere ecologista', 'non avere soldi', 'essere giovane', 'essere malato'], 'b'),

  q(17, 'C1', 'grammar', 'Se l’avessi saputo, ______ prima.', ['verrei', 'sarei venuto', 'venissi', 'verrò'], 'b'),
  q(18, 'C1', 'grammar', 'Non è che non ______ venire, è che non posso.', ['voglio', 'voglia', 'vorrei', 'volevo'], 'b'),
  q(19, 'C1', 'vocabulary', '«Prendere lucciole per lanterne» significa:', ['sbagliarsi grossolanamente', 'lavorare di notte', 'essere ottimista', 'risparmiare'], 'a'),
  q(20, 'C1', 'reading', 'Secondo il testo, qual è un rischio dello smart working?', ['Riduce la produttività', 'Può causare più esaurimento senza confini chiari', 'È solo temporaneo', 'Le aziende lo stanno abbandonando'], 'b',
    'Lo smart working, inizialmente presentato come una soluzione temporanea, si è ormai consolidato in molte aziende. Tuttavia, diversi studi avvertono che, in assenza di confini chiari tra vita privata e lavoro, può portare a giornate più lunghe e a un maggiore esaurimento.'),
];
