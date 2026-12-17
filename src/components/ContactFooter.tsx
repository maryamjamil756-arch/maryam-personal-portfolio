import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const emailItem = portfolioData.contact.find((c) => c.id === 'email');

  async function handleCopyEmail() {
    if (!emailItem) return;
    try {
      await navigator.clipboard.writeText(emailItem.displayValue);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section
      id="contact"
      className="flex min-h-[calc(100vh-5.5rem)] items-center bg-[#713B4B] text-[#F7EEE5]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[#DDAEAD]">
            Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F7EEE5] sm:text-4xl">
            Get in Touch
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {portfolioData.contact.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DDAEAD]/30 bg-[#F7EEE5]/[0.08] p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-lg font-semibold text-[#F7EEE5]">
                    {item.label}
                  </span>
                  {item.isPlaceholder && (
                    <span className="text-[11px] text-[#DDAEAD]">Placeholder</span>
                  )}
                </div>
                <p className="mt-2 truncate font-mono-tabular text-xs text-[#F7EEE5]/85">
                  {item.displayValue}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2">
                {item.id === 'email' && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#DDAEAD]/45 px-3 py-1.5 text-xs font-semibold text-[#F7EEE5] transition-colors hover:bg-[#DDAEAD] hover:text-[#2B141C]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}

                <a
                  href={item.href}
                  target={item.id === 'email' ? undefined : '_blank'}
                  rel={item.id === 'email' ? undefined : 'noreferrer'}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#F7EEE5] px-3.5 py-1.5 text-xs font-semibold text-[#713B4B] transition-colors hover:bg-[#DDAEAD] hover:text-[#2B141C]"
                >
                  {item.id === 'email' ? (
                    <>
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </>
                  ) : (
                    <>
                      <span>Open</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  )}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#DDAEAD]/25 pt-8 text-center text-xs text-[#F7EEE5]/75 sm:flex-row">
          <p>Maryam Jamil · BS Artificial Intelligence, BZU Multan</p>
          <p>maryamjamil756@gmail.com</p>
        </div>
      </div>
    </section>
  );
}
