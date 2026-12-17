import { portfolioData } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="min-h-[calc(100vh-8.5rem)] bg-[#F7EEE5] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[#A65F70]">
            Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B141C] sm:text-4xl">
            Skills &amp; Learning Domains
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {portfolioData.skills.map((category, idx) => {
            const barColor =
              idx === 0
                ? 'bg-[#713B4B]'
                : idx === 1
                  ? 'bg-[#A65F70]'
                  : 'bg-[#DDAEAD]';

            return (
              <div
                key={category.id}
                className="flex flex-col rounded-2xl border border-[#713B4B]/18 bg-[#FFFBF8] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-semibold text-[#713B4B]">
                    {category.index}
                  </span>
                  <span className={`h-1.5 w-10 rounded-full ${barColor}`} aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-[#2B141C]">
                  {category.title}
                </h3>

                <ul className="mt-5 divide-y divide-[#713B4B]/12 border-t border-[#713B4B]/12">
                  {category.items.map((item) => (
                    <li key={item.name} className="py-3">
                      <p className="text-sm font-semibold text-[#2B141C]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B4752]">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
