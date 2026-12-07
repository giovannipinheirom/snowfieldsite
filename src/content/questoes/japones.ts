import { TestQuestion } from '@/types';
import { q } from './_helper';

// REVISAR COM A EQUIPE PEDAGÓGICA
// Teste de nível de Japonês: 20 questões, 4 por nível.
// Os níveis seguem a escala do site (A1 a C1), mais ou menos equivalentes a N5 a N2 do JLPT.
export const japaneseQuestions: TestQuestion[] = [
  q(1, 'A1', 'grammar', 'わたし ______ ブラジルじんです。', ['は', 'を', 'に', 'で'], 'a'),
  q(2, 'A1', 'grammar', 'これは ______ ですか。 — ほんです。', ['なん', 'だれ', 'どこ', 'いつ'], 'a'),
  q(3, 'A1', 'vocabulary', 'O que significa 「ありがとう」?', ['Obrigado', 'Desculpe', 'Bom dia', 'Tchau'], 'a'),
  q(4, 'A1', 'grammar', 'がっこう ______ いきます。', ['へ', 'を', 'が', 'の'], 'a'),

  q(5, 'A2', 'grammar', 'きのう、えいがを ______。', ['みます', 'みました', 'みません', 'みて'], 'b'),
  q(6, 'A2', 'grammar', 'まどを ______ ください。', ['あけて', 'あける', 'あけた', 'あけ'], 'a'),
  q(7, 'A2', 'vocabulary', 'O que significa 「たかい」?', ['caro / alto', 'barato', 'pequeno', 'novo'], 'a'),
  q(8, 'A2', 'grammar', 'にほんごは むずかしい ______、おもしろいです。', ['ですが', 'から', 'ので', 'と'], 'a'),

  q(9, 'B1', 'grammar', 'あした あめが ______、しあいは ちゅうしです。', ['ふったら', 'ふって', 'ふります', 'ふった'], 'a'),
  q(10, 'B1', 'grammar', 'このケーキは はは ______ つくりました。', ['が', 'を', 'に', 'へ'], 'a'),
  q(11, 'B1', 'vocabulary', 'Quando se usa 「おつかれさまです」?', ['Para reconhecer o esforço/trabalho de alguém', 'Antes de comer', 'Para dar boa noite', 'Para dar parabéns pelo aniversário'], 'a'),
  q(12, 'B1', 'reading', 'Como o Tanaka vai para a empresa hoje?', ['De trem', 'De ônibus', 'A pé', 'De carro'], 'b',
    'たなかさんは まいにち でんしゃで かいしゃに いきます。でも きょうは でんしゃが とまっているので、バスで いきます。'),

  q(13, 'B2', 'grammar', 'しゅくだいを わすれて、せんせいに ______。', ['しかられました', 'しかりました', 'しかります', 'しからせました'], 'a'),
  q(14, 'B2', 'grammar', 'にほんへ いった ______ が ありますか。', ['こと', 'もの', 'ところ', 'とき'], 'a'),
  q(15, 'B2', 'grammar', 'しゃちょうは もう ______。 (forma respeitosa: “o presidente já chegou”)', ['いらっしゃいました', 'まいりました', 'おりました', 'いました'], 'a'),
  q(16, 'B2', 'vocabulary', 'O que significa 「さすが」?', ['Como era de se esperar (elogio)', 'Infelizmente', 'De repente', 'Por acaso'], 'a'),

  q(17, 'C1', 'grammar', 'かれは しっぱいを おそれる ______、なにも ちょうせんしない。', ['あまり', 'ばかり', 'ほど', 'だけ'], 'a'),
  q(18, 'C1', 'grammar', 'いくら れんしゅう ______、なかなか じょうずに ならない。', ['しても', 'したら', 'すれば', 'すると'], 'a'),
  q(19, 'C1', 'vocabulary', 'O que significa 「一期一会（いちごいちえ）」?', ['Cada encontro é único e não se repete', 'Uma fruta por dia', 'Primeiro lugar', 'Trabalho em equipe'], 'a'),
  q(20, 'C1', 'reading', 'Segundo o texto, qual é um problema do trabalho em casa?', ['Perder tempo no trânsito', 'Separar trabalho e vida pessoal é difícil, e algumas pessoas trabalham demais', 'Os salários diminuem', 'Falta internet'], 'b',
    'さいきん、ざいたくきんむが ふえています。つうきんじかんが なくなるので べんりですが、しごとと プライベートの くべつが むずかしく、はたらきすぎて しまう ひとも います。'),
];
