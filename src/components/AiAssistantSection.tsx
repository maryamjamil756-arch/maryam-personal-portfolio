import { FormEvent, useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

function cleanPlainText(raw: string): string {
  return raw
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*/g, '')
    .replace(/#{1,6}\s*/g, '')
    .trim();
}

export function AiAssistantSection() {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    portfolioData.assistantDemoTopics[0].id
  );

  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const feedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function checkStatus() {
      try {
        const res = await fetch('/api/assistant/status');
        if (!res.ok) {
          if (!cancelled) setConfigured(false);
          return;
        }
        const data = (await res.json()) as { configured?: boolean };
        if (!cancelled) {
          setConfigured(Boolean(data.configured));
        }
      } catch {
        if (!cancelled) setConfigured(false);
      }
    }
    checkStatus();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, isLoading, errorMessage]);

  const activeDemoTopic =
    portfolioData.assistantDemoTopics.find((t) => t.id === selectedTopicId) ??
    portfolioData.assistantDemoTopics[0];

  async function handleAskLive(promptText: string) {
    const trimmed = promptText.trim();
    if (!trimmed || !configured || isLoading) return;

    setErrorMessage(null);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setQuestion('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as {
        configured?: boolean;
        answer?: string;
        error?: string;
      };

      if (!res.ok) {
        if (data.configured === false) {
          setConfigured(false);
        }
        setErrorMessage(data.error || 'Unable to reach the assistant right now.');
        return;
      }

      if (data.answer) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: cleanPlainText(data.answer!) },
        ]);
      }
    } catch {
      setErrorMessage('Network error while contacting the assistant.');
    } finally {
      setIsLoading(false);
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    if (configured) {
      void handleAskLive(question);
    }
  }

  return (
    <section id="assistant" className="min-h-[calc(100vh-8.5rem)] bg-[#F7EEE5] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[#A65F70]">
            Portfolio Assistant
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B141C] sm:text-4xl">
            Ask About Maryam
          </h2>
        </div>

        <div className="mt-8 rounded-2xl border border-[#713B4B]/20 bg-[#FFFBF8] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#713B4B]/15 pb-4">
            <span className="font-display text-base font-semibold text-[#2B141C]">
              {configured === false
                ? 'Portfolio Assistant · Demo Preview'
                : 'Portfolio Assistant'}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {portfolioData.assistantDemoTopics.map((topic) => {
              const isActive = topic.id === selectedTopicId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    setSelectedTopicId(topic.id);
                    if (configured) {
                      void handleAskLive(topic.question);
                    }
                  }}
                  className={`min-h-[38px] cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-60 ${
                    isActive
                      ? 'border-[#713B4B] bg-[#713B4B] text-[#F7EEE5]'
                      : 'border-[#713B4B]/20 bg-[#F7EEE5] text-[#2B141C] hover:border-[#A65F70]'
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 space-y-3">
            {configured === true ? (
              <>
                {messages.length === 0 && !errorMessage ? (
                  <div className="rounded-xl border border-[#713B4B]/12 bg-[#F7EEE5]/75 p-4 text-center text-sm text-[#6B4752]">
                    Select a topic above or ask a question below.
                  </div>
                ) : (
                  <div
                    ref={feedRef}
                    className="max-h-72 space-y-2.5 overflow-y-auto pr-1"
                  >
                    {messages.map((msg, i) => (
                      <div
                        key={i}
                        className={`rounded-xl border p-3.5 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'ml-8 border-[#713B4B]/20 bg-[#DDAEAD]/30 text-[#2B141C]'
                            : 'mr-8 border-[#713B4B]/15 bg-[#F7EEE5]/75 text-[#2B141C]'
                        }`}
                      >
                        <p className="mb-1 text-xs font-semibold text-[#713B4B]">
                          {msg.role === 'user' ? 'You' : 'Assistant'}
                        </p>
                        <p className="whitespace-pre-line">{cleanPlainText(msg.text)}</p>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="mr-8 rounded-xl border border-[#713B4B]/15 bg-[#F7EEE5]/75 p-3.5 text-sm text-[#6B4752]">
                        Thinking...
                      </div>
                    )}
                    {errorMessage && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#713B4B]/40 bg-[#DDAEAD]/35 p-3.5 text-xs font-medium text-[#713B4B]"
                      >
                        {errorMessage}
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-xl border border-[#713B4B]/15 bg-[#F7EEE5]/75 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-[#713B4B]">
                    Static Demo Preview · {activeDemoTopic.label}
                  </p>
                  <span className="font-mono-tabular text-[11px] text-[#6B4752]">
                    Not connected to live AI
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#2B141C]">
                  {activeDemoTopic.question}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B4752]">
                  {activeDemoTopic.demoAnswer}
                </p>
              </div>
            )}
          </div>

          <form onSubmit={handleFormSubmit} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor="assistant-question-input" className="sr-only">
              Ask a question about Maryam Jamil
            </label>
            <input
              id="assistant-question-input"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={configured !== true || isLoading}
              placeholder={
                configured === true
                  ? 'Ask about education, skills, projects, or AI interests...'
                  : 'Demo mode — connect a backend AI API to enable custom questions'
              }
              className="min-h-[44px] flex-1 rounded-lg border border-[#713B4B]/25 bg-[#F7EEE5] px-3.5 py-2 text-sm text-[#2B141C] placeholder:text-[#6B4752]/80 focus:border-[#713B4B] focus:outline-none disabled:cursor-not-allowed disabled:opacity-65"
            />
            <button
              type="submit"
              disabled={configured !== true || isLoading || !question.trim()}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#713B4B] px-5 py-2 text-sm font-semibold text-[#F7EEE5] transition-colors hover:bg-[#A65F70] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              <span>Ask</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
