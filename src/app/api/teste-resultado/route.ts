import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendLeadEmail } from '@/lib/email';
import { LeadFormData } from '@/types';
import { getLevelTest } from '@/content/questoes';

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const testResultSchema = z.object({
  name: z.string().min(2, 'Nome é obrigatório'),
  phone: z.string().min(8, 'Telefone é obrigatório'),
  email: z.string().email('E-mail válido é obrigatório'),
  lgpdConsent: z.boolean().refine(val => val === true, 'Consentimento é obrigatório'),
  language: z.string().default('Inglês'),
  languageSlug: z.string().default('ingles'),
  level: z.string(),
  totalScore: z.number(),
  totalQuestions: z.number(),
  scoresByLevel: z.record(z.string(), z.number()),
  answers: z.record(z.string(), z.string()),
  _gotcha: z.string().optional(),
  _renderedAt: z.number().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Anti-spam honeypot
    if (body._gotcha && body._gotcha.trim().length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const parsed = testResultSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const questions = (getLevelTest(data.languageSlug) ?? getLevelTest('ingles')!).questions;

    // Formata os detalhes do teste para o e-mail
    const testDetails = `
      <p><strong>Nível Estimado:</strong> <span style="font-size: 16px; color: #0a9cc0; font-weight: bold;">${data.level}</span></p>
      <p><strong>Pontuação Total:</strong> ${data.totalScore} de ${data.totalQuestions} acertos</p>
      <p><strong>Pontuação por Nível:</strong></p>
      <ul>
        ${Object.entries(data.scoresByLevel)
          .map(([lvl, score]) => `<li>Nível ${lvl}: ${score} acertos</li>`)
          .join('')}
      </ul>
      <h4 style="margin: 16px 0 8px 0;">Perguntas e respostas do aluno:</h4>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
        <tr style="background: #e6eff3; text-align: left;">
          <th style="padding: 6px; border: 1px solid #cddde5;">#</th>
          <th style="padding: 6px; border: 1px solid #cddde5;">Pergunta</th>
          <th style="padding: 6px; border: 1px solid #cddde5;">Resposta do aluno</th>
          <th style="padding: 6px; border: 1px solid #cddde5;">Resposta correta</th>
        </tr>
        ${questions
          .map((q, i) => {
            const chosenId = data.answers[String(q.id)];
            const chosen = q.options.find((o) => o.id === chosenId);
            const correct = q.options.find((o) => o.id === q.correctOptionId);
            const ok = chosenId === q.correctOptionId;
            return `<tr>
              <td style="padding: 6px; border: 1px solid #cddde5;">${i + 1} (${q.level})</td>
              <td style="padding: 6px; border: 1px solid #cddde5;">${escapeHtml(q.question)}</td>
              <td style="padding: 6px; border: 1px solid #cddde5; color: ${ok ? '#15803d' : '#b91c1c'};">${ok ? '✔' : '✘'} ${chosen ? escapeHtml(chosen.text) : '(sem resposta)'}</td>
              <td style="padding: 6px; border: 1px solid #cddde5;">${correct ? escapeHtml(correct.text) : ''}</td>
            </tr>`;
          })
          .join('')}
      </table>
    `;

    const leadPayload: LeadFormData = {
      name: data.name,
      phone: data.phone,
      email: data.email,
      audience: 'mim',
      language: data.language,
      lgpdConsent: data.lgpdConsent,
      goal: `Teste de Nível (${data.level})`,
      pageSource: '/teste-de-nivel',
    };

    const subject = `[Teste de Nível – ${data.language}] ${data.name} – Nível ${data.level} (${data.totalScore}/${data.totalQuestions})`;

    const sent = await sendLeadEmail(leadPayload, {
      subject,
      isTestResult: true,
      testDetails,
    });

    if (!sent.success) {
      return NextResponse.json({ success: false, error: 'Falha ao enviar e-mail' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Erro no handler /api/teste-resultado:', err);
    return NextResponse.json({ success: false, error: 'Erro ao registrar teste' }, { status: 500 });
  }
}
