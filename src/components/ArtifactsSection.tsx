import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export function ArtifactsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section id="artifacts" className="border-b border-[#713B4B]/15 bg-[#F7EEE5] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[#A65F70]">
            Academic Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B141C] sm:text-4xl">
            Digital Artifacts &amp; Coursework
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.artifacts.map((artifact) => {
            const isSelected = selectedId === artifact.id;
            return (
              <button
                key={artifact.id}
                type="button"
                onClick={() =>
                  setSelectedId((prev) => (prev === artifact.id ? null : artifact.id))
                }
                aria-pressed={isSelected}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#713B4B] ${
                  isSelected
                    ? 'border-[#713B4B] bg-[#DDAEAD]/35'
                    : 'border-[#713B4B]/18 bg-[#FFFBF8] hover:border-[#A65F70]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-semibold text-[#713B4B]">
                      {artifact.code}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A65F70]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#2B141C]">
                    {artifact.title}
                  </h3>
                </div>

                <p className="mt-4 border-t border-[#713B4B]/12 pt-3 text-xs leading-relaxed text-[#6B4752]">
                  {artifact.topics.join(' · ')}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
