import { ArrowRight, ArrowUpRight, Compass, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { ConnectedSystemsVisual } from './ConnectedSystemsVisual';
import type { PortfolioPage } from './Navbar';

interface HeroProps {
  onNavigate: (page: PortfolioPage) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const linkedIn = portfolioData.contact.find((c) => c.id === 'linkedin');
  const github = portfolioData.contact.find((c) => c.id === 'github');
  const email = portfolioData.contact.find((c) => c.id === 'email');

  return (
    <section
      aria-label="Home introduction"
      className="relative flex min-h-[calc(100vh-5.5rem)] items-center py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-wide text-[#713B4B]">
              BS Artificial Intelligence · BZU Multan
            </p>

            <h1 className="mt-4 font-display text-5xl leading-[1.02] font-semibold tracking-tight text-[#2B141C] sm:text-6xl lg:text-[4.25rem]">
              Maryam <span className="text-[#A65F70]">Jamil</span>
            </h1>

            <p className="mt-3 font-display text-xl font-medium text-[#713B4B] sm:text-2xl">
              {portfolioData.hero.headline}
            </p>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#6B4752] sm:text-lg">
              {portfolioData.hero.supportingText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#713B4B] px-6 py-2.5 text-sm font-semibold text-[#F7EEE5] transition-colors duration-150 hover:bg-[#A65F70] whitespace-nowrap shrink-0"
              >
                <span>{portfolioData.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('ask-ai')}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#713B4B]/25 bg-[#FFFBF8] px-6 py-2.5 text-sm font-semibold text-[#2B141C] transition-colors duration-150 hover:bg-[#DDAEAD]/45 whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-4 w-4 text-[#713B4B]" aria-hidden="true" />
                <span>Ask My Portfolio</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('journey')}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#DDAEAD] bg-[#DDAEAD]/30 px-5 py-2.5 text-sm font-semibold text-[#2B141C] transition-colors duration-150 hover:border-[#713B4B] whitespace-nowrap shrink-0"
              >
                <Compass className="h-4 w-4 text-[#713B4B]" aria-hidden="true" />
                <span>{portfolioData.hero.secondaryCta}</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {linkedIn && (
                <a
                  href={linkedIn.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#713B4B]/20 bg-[#FFFBF8] px-4 py-1.5 text-xs font-semibold text-[#2B141C] transition-colors hover:border-[#713B4B] hover:text-[#713B4B]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#713B4B]/20 bg-[#FFFBF8] px-4 py-1.5 text-xs font-semibold text-[#2B141C] transition-colors hover:border-[#713B4B] hover:text-[#713B4B]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {email && (
                <a
                  href={email.href}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#713B4B]/20 bg-[#FFFBF8] px-4 py-1.5 text-xs font-semibold text-[#2B141C] transition-colors hover:border-[#713B4B] hover:text-[#713B4B]"
                >
                  <span>Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <ConnectedSystemsVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
