import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { Language } from '../types';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface StudyAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

const SUGGESTED_QUESTIONS: Record<'ar' | 'en', string[]> = {
  ar: [
    'ما أهمية إلغاء قانون قيصر عام 2025؟',
    'من تولى قيادة المرحلة الانتقالية وما أبرز خطواته؟',
    'ما التحديات المتعلقة بالدمج العسكري وقوات سوريا الديمقراطية؟',
    'لخّص لي أهم نقاط الدرس للتحضير للاختبار النهائي.',
  ],
  en: [
    'Why was repealing the Caesar Act in 2025 important?',
    'Who led the transitional phase and what were the key institutional steps?',
    'What are the military integration challenges regarding the SDF?',
    'Summarize the key points to prepare for the final exam.',
  ],
};

export function StudyAssistantModal({
  isOpen,
  onClose,
  lang,
}: StudyAssistantModalProps) {
  const isAr = lang === 'ar';
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isOpen]);

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    setErrorMsg('');
    setInput('');
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historySnapshot = messages.slice(-8).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          lang,
          history: historySnapshot,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setErrorMsg(
          data.error ||
            (isAr
              ? 'تعذر الحصول على إجابة حالياً. يرجى المحاولة مجدداً.'
              : 'Could not get an answer right now. Please try again.')
        );
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setErrorMsg(
        isAr
          ? 'حدث خطأ في الاتصال بالخادم. يرجى المحاولة مرة أخرى.'
          : 'Network error while contacting the server. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleClear = () => {
    setMessages([]);
    setErrorMsg('');
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#06060b]/90"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistant-modal-title"
    >
      <div className="w-full max-w-2xl h-[82vh] max-h-[700px] rounded-xl bg-[#13111e] border border-[#ff2d78]/60 shadow-[0_0_40px_rgba(255,45,120,0.28)] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#13111e] border-b border-[#322742] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#1d182d] border border-[#ff6ba8]/65 flex items-center justify-center text-[#ff6ba8] shrink-0">
              <Bot className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="assistant-modal-title"
                className="text-base sm:text-lg font-extrabold text-[#f2eaf6] truncate"
              >
                {isAr
                  ? 'المساعد الشخصي للدرس'
                  : 'Personal Lesson Assistant'}
              </h2>
              <p className="text-xs text-[#b8adc8] truncate">
                {isAr
                  ? 'اسأل أي سؤال حول التطورات في سوريا (2024–2026)'
                  : 'Ask any question about Syria’s 2024–2026 lesson'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="w-9 h-9 rounded-md border border-[#322742] bg-[#0d0c15] text-[#b8adc8] hover:text-[#ff6ba8] hover:border-[#ff6ba8] flex items-center justify-center cursor-pointer"
                aria-label={isAr ? 'مسح المحادثة' : 'Clear chat'}
                title={isAr ? 'مسح المحادثة' : 'Clear chat'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-md border border-[#322742] bg-[#0d0c15] text-[#f2eaf6] hover:border-[#ff6ba8] flex items-center justify-center cursor-pointer"
              aria-label={isAr ? 'إغلاق' : 'Close'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-3.5 bg-[#0d0c15]">
          {/* Welcome / Empty State */}
          {messages.length === 0 && (
            <div className="flex flex-col gap-4 my-auto py-4">
              <div className="p-4 rounded-xl bg-[#13111e] border border-[#322742] flex flex-col gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00ffcc]">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>{isAr ? 'مرحباً بك!' : 'Welcome!'}</span>
                </div>
                <p className="text-sm text-[#f2eaf6] leading-relaxed">
                  {isAr
                    ? 'أنا مساعدك الشخصي لمادة الدرس. يمكنك سؤالي عن المرحلة الانتقالية، قانون قيصر، مشاريع الطاقة والكهرباء، تحديات الدمج العسكري، أو طلب تلخيص سريع قبل الاختبار.'
                    : 'I am your personal study assistant for this lesson. Ask me about the political transition, the Caesar Act repeal, energy and power projects, military integration, or a quick review before the exam.'}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-[#b8adc8]">
                  {isAr ? 'أسئلة مقترحة للبدء:' : 'Suggested starter questions:'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SUGGESTED_QUESTIONS[lang].map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => void sendQuestion(q)}
                      className="p-3 rounded-lg bg-[#13111e] border border-[#322742] hover:border-[#ff6ba8] hover:bg-[#1d182d] text-start text-xs sm:text-sm text-[#f2eaf6] transition-all cursor-pointer leading-snug"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Conversation Messages */}
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${
                  isUser ? 'justify-end' : 'justify-start'
                }`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-md bg-[#1d182d] border border-[#00ffcc]/50 flex items-center justify-center text-[#00ffcc] shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" aria-hidden="true" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] px-4 py-3 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? 'bg-[#ff2d78] text-[#1a000d] font-semibold'
                      : 'bg-[#13111e] border border-[#322742] text-[#f2eaf6]'
                  }`}
                >
                  {msg.text}
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-md bg-[#1d182d] border border-[#ff6ba8]/60 flex items-center justify-center text-[#ff6ba8] shrink-0 mt-0.5">
                    <User className="w-4 h-4" aria-hidden="true" />
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-2.5 text-xs text-[#00ffcc]">
              <div className="w-8 h-8 rounded-md bg-[#1d182d] border border-[#00ffcc]/50 flex items-center justify-center shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              </div>
              <span>
                {isAr ? 'جارٍ إعداد الإجابة...' : 'Preparing answer...'}
              </span>
            </div>
          )}

          {errorMsg && (
            <div
              className="p-3 rounded-lg bg-[#2a1016] border border-[#ff5252] text-xs sm:text-sm text-[#ffe5e5]"
              role="alert"
            >
              {errorMsg}
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-3.5 bg-[#13111e] border-t border-[#322742] flex items-center gap-2.5 shrink-0"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={1000}
            placeholder={
              isAr
                ? 'اكتب سؤالك حول الدرس هنا...'
                : 'Type your question about the lesson here...'
            }
            className="flex-1 min-w-0 min-h-[44px] px-4 rounded-lg bg-[#0d0c15] border border-[#322742] focus:border-[#ff6ba8] focus:outline-none text-sm text-[#f2eaf6] placeholder:text-[#8d829f]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="btn-neon btn-neon-accent !min-h-[44px] !px-4"
            aria-label={isAr ? 'إرسال السؤال' : 'Send question'}
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {isAr ? 'إرسال' : 'Send'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
