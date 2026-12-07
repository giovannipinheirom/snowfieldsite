import { TestQuestion } from '@/types';
import { q } from './_helper';

// REVISAR COM A EQUIPE PEDAGÓGICA
// Teste de nível de Espanhol: 20 questões, 4 por nível (A1 a C1).
export const spanishQuestions: TestQuestion[] = [
  q(1, 'A1', 'grammar', 'Hola, ¿cómo te ______?', ['llamas', 'llamo', 'llama', 'llaman'], 'a'),
  q(2, 'A1', 'grammar', 'Nosotros ______ brasileños.', ['es', 'somos', 'están', 'son'], 'b'),
  q(3, 'A1', 'vocabulary', '¿Qué hora es? — Son las tres y ______. (3:30)', ['media', 'medio', 'mitad', 'cuarenta'], 'a'),
  q(4, 'A1', 'grammar', 'Me ______ mucho el chocolate.', ['gusto', 'gustan', 'gusta', 'gustas'], 'c'),

  q(5, 'A2', 'grammar', 'Ayer ______ al cine con mis amigos.', ['voy', 'fui', 'iba', 'iré'], 'b'),
  q(6, 'A2', 'grammar', '¿Dónde ______ el baño, por favor?', ['es', 'hay', 'está', 'son'], 'c'),
  q(7, 'A2', 'vocabulary', 'En el restaurante, para pagar: «¿Me trae la ______, por favor?»', ['cuenta', 'carta', 'mesa', 'propina'], 'a'),
  q(8, 'A2', 'grammar', 'Cuando era niño, ______ en la playa todos los veranos.', ['jugué', 'juego', 'jugaba', 'jugaré'], 'c'),

  q(9, 'B1', 'grammar', 'Espero que te ______ bien en el examen.', ['va', 'vaya', 'irá', 'iba'], 'b'),
  q(10, 'B1', 'grammar', 'Si tuviera más tiempo, ______ a estudiar japonés.', ['empiezo', 'empezaré', 'empezaría', 'empecé'], 'c'),
  q(11, 'B1', 'vocabulary', 'En español, la palabra «exquisito» significa:', ['extraño', 'delicioso', 'caro', 'antiguo'], 'b'),
  q(12, 'B1', 'reading', '¿Qué hará Marta este viernes?', ['Trabajará desde casa', 'Irá a la oficina', 'Viajará a otra ciudad', 'No trabajará'], 'b',
    'Marta trabaja en una empresa de tecnología en Madrid. Normalmente va a la oficina en metro, pero los viernes trabaja desde casa. Este viernes, sin embargo, tiene una reunión importante con un cliente y tendrá que ir a la oficina.'),

  q(13, 'B2', 'grammar', 'Me pidió que le ______ el informe antes del lunes.', ['mando', 'mandaré', 'mandara', 'mandaría'], 'c'),
  q(14, 'B2', 'grammar', 'Lo hice ______ tú me lo pediste.', ['por que', 'porque', 'porqué', 'por qué'], 'b'),
  q(15, 'B2', 'vocabulary', '«Echar de menos» a alguien significa:', ['extrañar', 'ignorar', 'olvidar', 'criticar'], 'a'),
  q(16, 'B2', 'grammar', 'Cuando ______ a Madrid, llámame.', ['llegas', 'llegues', 'llegarás', 'llegabas'], 'b'),

  q(17, 'C1', 'grammar', 'De ______ sabido, habría venido antes.', ['haberlo', 'haber', 'habiéndolo', 'hubo'], 'a'),
  q(18, 'C1', 'grammar', 'No es que no ______ ir, es que no puedo.', ['quiero', 'quiera', 'querría', 'quise'], 'b'),
  q(19, 'C1', 'vocabulary', '«Estar en las nubes» significa:', ['estar muy feliz', 'estar distraído', 'viajar en avión', 'estar enfermo'], 'b'),
  q(20, 'C1', 'reading', 'Según el texto, ¿cuál es un riesgo del teletrabajo?', ['Reduce la productividad', 'Puede aumentar el agotamiento si no hay límites claros', 'Solo funciona de forma temporal', 'Las empresas lo están abandonando'], 'b',
    'El teletrabajo, que en un principio se presentó como una solución temporal, se ha consolidado en muchas empresas. No obstante, varios estudios advierten que, sin límites claros entre la vida personal y la profesional, puede derivar en jornadas más largas y mayor agotamiento.'),
];
