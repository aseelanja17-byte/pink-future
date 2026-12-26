import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const LESSON_GROUNDING_CONTEXT = `
Core Lesson Facts (Syria 2024–2026 — Grades 7–9 Educational Unit):
1. Political Transition:
   - The regime of Bashar al-Assad fell in December 2024.
   - A transitional government led by Ahmed al-Sharaa took office.
   - Early institutional steps included reactivating official state ministries/institutions, forming a National Security Council, and building new regional and international diplomatic relations.
2. International Sanctions Relief:
   - During 2025, the United States, European Union, Canada, and United Kingdom lifted most broad economic sanctions and repealed the US Caesar Act.
   - Reports (such as Syria TV) noted tracking any remaining targeted restrictions so companies can comply safely, while acknowledging the main legal barrier to reconstruction investment was removed.
   - Syria gradually reintegrated into regional and international circles.
3. Energy, Infrastructure & Reconstruction:
   - Lifting sanctions enabled multi-billion-dollar investment agreements focused on infrastructure repair, electricity generation, oil exploration, and reconstruction.
   - Reports (such as Asharq Bloomberg) emphasize that turning signed agreements into everyday improvements takes time, execution, and security stability.
4. Security Integration & Humanitarian Challenges:
   - Major remaining challenges include completing the integration of armed factions—specifically including the Syrian Democratic Forces (SDF)—into official Syrian state institutions.
   - Socio-economic challenges include the humanitarian situation, massive reconstruction costs, and strained household purchasing power.
5. Verified 2025 Sources Cited in This Unit:
   - Syria TV ("After Repealing Caesar: Which US Sanctions Remain on Syria?", 2025)
   - Al Jazeera ("2025 Year in Review for Syria: Defining Events & a New Phase", 2025)
   - Ultra Syria ("Syria in 2025: The Year of Major Transformations", 2025)
   - Asharq Bloomberg ("Syria One Year After the Transition: Achievements & Remaining Challenges", 2025)
   - Asbar Center ("The Security and Humanitarian Situation in Syria After Assad", 2025)
`.trim();

function buildSystemInstruction(lang: 'ar' | 'en'): string {
  const languageRule =
    lang === 'ar'
      ? 'Respond in clear, friendly, age-appropriate Arabic suitable for Grades 7–9 students. Keep answers focused, accurate, well-structured, and easy to study (usually 2–6 sentences or concise bullet points).'
      : 'Respond in clear, friendly, age-appropriate English suitable for Grades 7–9 students. Keep answers focused, accurate, well-structured, and easy to study (usually 2–6 sentences or concise bullet points).';

  return [
    'You are the PINK FUTURE Personal Study Assistant helping middle-school students (Grades 7–9) understand the lesson about recent developments in Syria (2024–2026).',
    languageRule,
    'Base your answers strictly on the verified lesson facts below. If the student asks about an unrelated topic outside this lesson, politely remind them you specialize in this lesson and suggest a relevant question they can ask instead.',
    'Do not use markdown HTML tags. Plain text or simple dashes for bullets are great.',
    '',
    LESSON_GROUNDING_CONTEXT,
  ].join('\n');
}

interface IncomingTurn {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeHistory(raw: unknown): IncomingTurn[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: IncomingTurn[] = [];
  for (const item of raw.slice(-10)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const text = (item as { text?: unknown }).text;
    if ((role === 'user' || role === 'assistant') && typeof text === 'string') {
      const trimmed = text.trim().slice(0, 1200);
      if (trimmed.length > 0) {
        cleaned.push({ role, text: trimmed });
      }
    }
  }
  return cleaned;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/assistant', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          req.body?.lang === 'en'
            ? 'The study assistant service is not configured yet. Please check Settings > Secrets.'
            : 'خدمة المساعد الشخصي غير مهيأة حالياً. يرجى التحقق من مفتاح الخدمة في الإعدادات.',
      });
      return;
    }

    const lang: 'ar' | 'en' = req.body?.lang === 'en' ? 'en' : 'ar';
    const rawQuestion = req.body?.question;
    if (typeof rawQuestion !== 'string' || rawQuestion.trim().length === 0) {
      res.status(400).json({
        error:
          lang === 'en'
            ? 'Please enter a valid question.'
            : 'يرجى كتابة سؤال واضح أولاً.',
      });
      return;
    }

    const question = rawQuestion.trim().slice(0, 1000);
    const history = sanitizeHistory(req.body?.history);

    // Format conversation context as a compact prompt for stateless single-turn safety
    const transcriptLines = history.map((turn) =>
      `${turn.role === 'user' ? 'Student' : 'Assistant'}: ${turn.text}`
    );
    const fullInput =
      transcriptLines.length > 0
        ? `Previous conversation:\n${transcriptLines.join('\n')}\n\nStudent's new question: ${question}`
        : question;

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: fullInput,
        system_instruction: buildSystemInstruction(lang),
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error:
            lang === 'en'
              ? 'No response received from the assistant. Please try again.'
              : 'لم يتم استلام رد من المساعد. يرجى المحاولة مرة أخرى.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      const msg =
        status === 429
          ? lang === 'en'
            ? 'Rate limit reached. Please wait a moment and try again.'
            : 'تم بلوغ الحد المؤقت للطلبات. يرجى الانتظار لحظة والمحاولة مجدداً.'
          : status === 400 || status === 403
            ? lang === 'en'
              ? 'Unable to connect with the API key. Please check Settings > Secrets.'
              : 'تعذر الاتصال بمفتاح الخدمة. يرجى التحقق من Settings > Secrets.'
            : lang === 'en'
              ? 'Something went wrong while generating an answer. Please try again.'
              : 'حدث خطأ أثناء توليد الإجابة. يرجى المحاولة مرة أخرى.';

      res.status(status >= 400 && status < 600 ? status : 500).json({ error: msg });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
