import { portfolioData } from '../data/portfolioData';

export function AiExplorationSection() {
  return (
    <section id="ai-lab" className="bg-[#DDAEAD]/20 py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[#A65F70]">
            AI Exploration
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B141C] sm:text-4xl">
            Experimentation &amp; Concept Lab
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.aiExploration.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#713B4B]/18 bg-[#FFFBF8] p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      item.isConcept ? 'text-[#713B4B]' : 'text-[#A65F70]'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span className="font-mono-tabular text-xs font-semibold text-[#6B4752]">
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-semibold text-[#2B141C]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#6B4752]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
