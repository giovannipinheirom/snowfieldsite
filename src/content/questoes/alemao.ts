import { TestQuestion } from '@/types';
import { q } from './_helper';

// REVISAR COM A EQUIPE PEDAGÓGICA
// Teste de nível de Alemão: 20 questões, 4 por nível (A1 a C1).
export const germanQuestions: TestQuestion[] = [
  q(1, 'A1', 'grammar', 'Ich ______ aus Brasilien.', ['kommt', 'komme', 'kommen', 'kommst'], 'b'),
  q(2, 'A1', 'grammar', 'Wie ______ du?', ['heißt', 'heiße', 'heißen', 'heiß'], 'a'),
  q(3, 'A1', 'vocabulary', 'Das Gegenteil von „groß“ ist:', ['klein', 'lang', 'alt', 'dick'], 'a'),
  q(4, 'A1', 'grammar', 'Das ist ______ Tisch.', ['die', 'der', 'das', 'den'], 'b'),

  q(5, 'A2', 'grammar', 'Gestern ______ ich ins Kino gegangen.', ['habe', 'bin', 'war', 'werde'], 'b'),
  q(6, 'A2', 'grammar', 'Ich gebe ______ Mann das Buch.', ['der', 'den', 'dem', 'des'], 'c'),
  q(7, 'A2', 'vocabulary', 'Im Restaurant, zum Bezahlen: „Die ______, bitte!“', ['Rechnung', 'Karte', 'Gabel', 'Küche'], 'a'),
  q(8, 'A2', 'grammar', 'Ich kann heute nicht kommen, ______ ich krank bin.', ['weil', 'denn', 'aber', 'oder'], 'a'),

  q(9, 'B1', 'grammar', 'Wenn ich mehr Zeit hätte, ______ ich mehr reisen.', ['werde', 'würde', 'wurde', 'wäre'], 'b'),
  q(10, 'B1', 'grammar', 'Das ist die Frau, ______ ich gestern gesehen habe.', ['der', 'die', 'den', 'dem'], 'b'),
  q(11, 'B1', 'vocabulary', '„Ich drücke dir die Daumen“ bedeutet:', ['Ich wünsche dir Glück', 'Ich bin wütend', 'Ich habe Schmerzen', 'Ich helfe dir beim Umzug'], 'a'),
  q(12, 'B1', 'reading', 'Wie fährt Lukas heute zur Arbeit?', ['Mit der S-Bahn', 'Mit dem Auto', 'Mit dem Fahrrad', 'Er arbeitet von zu Hause'], 'c',
    'Lukas arbeitet bei einer Autofirma in Stuttgart. Normalerweise fährt er mit der S-Bahn zur Arbeit, aber heute streiken die Bahnmitarbeiter. Deshalb fährt er mit dem Fahrrad.'),

  q(13, 'B2', 'grammar', 'Obwohl es regnete, ______ wir spazieren.', ['gehen', 'gingen', 'sind gegangen', 'gegangen'], 'b'),
  q(14, 'B2', 'grammar', 'Er tut so, als ob er alles ______.', ['weiß', 'wüsste', 'gewusst', 'wissen'], 'b'),
  q(15, 'B2', 'grammar', 'Das Projekt muss bis Freitag ______ werden.', ['abschließen', 'abgeschlossen', 'abschloss', 'abzuschließen'], 'b'),
  q(16, 'B2', 'vocabulary', '„Tomaten auf den Augen haben“ bedeutet:', ['etwas Offensichtliches nicht sehen', 'müde sein', 'viel essen', 'weinen'], 'a'),

  q(17, 'C1', 'grammar', 'Hätte ich das gewusst, ______ ich früher gekommen.', ['wäre', 'hätte', 'würde', 'war'], 'a'),
  q(18, 'C1', 'grammar', 'Je mehr man übt, ______ besser spricht man.', ['desto', 'als', 'wie', 'so'], 'a'),
  q(19, 'C1', 'vocabulary', '„Den Nagel auf den Kopf treffen“ bedeutet:', ['genau das Richtige sagen', 'sich verletzen', 'handwerklich begabt sein', 'wütend werden'], 'a'),
  q(20, 'C1', 'reading', 'Welches Risiko des Homeoffice nennt der Text?', ['Es senkt die Produktivität', 'Ohne klare Grenzen kann es zu mehr Erschöpfung führen', 'Es ist nur vorübergehend', 'Die Unternehmen schaffen es ab'], 'b',
    'Das Homeoffice, das zunächst als vorübergehende Lösung galt, hat sich in vielen Unternehmen dauerhaft etabliert. Mehrere Studien warnen jedoch, dass es ohne klare Grenzen zwischen Privat- und Berufsleben zu längeren Arbeitszeiten und stärkerer Erschöpfung führen kann.'),
];
