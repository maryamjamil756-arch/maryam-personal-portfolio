import { portfolioData } from '../data/portfolioData';

export function AboutAndEducation() {
  return (
    <section id="about" className="min-h-[calc(100vh-8.5rem)] bg-[#F7EEE5] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[#A65F70]">
            About &amp; Academic Profile
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B141C] sm:text-4xl">
            {portfolioData.about.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6B4752] sm:text-base">
            {portfolioData.about.summary}
          </p>
        </div>

        {/* Symmetrical 50/50 Split: Academic Profile & Core Interests */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Clean Academic Profile Card (replaces timeline) */}
          <div
            id="education"
            className="flex flex-col justify-between rounded-2xl border border-[#713B4B]/18 bg-[#FFFBF8] p-6 sm:p-7 lg:col-span-6"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2 border-b border-[#713B4B]/15 pb-3">
                <h3 className="font-display text-xl font-semibold text-[#2B141C]">
                  Academic Profile
                </h3>
                <span className="font-mono-tabular text-xs font-semibold text-[#713B4B]">
                  {portfolioData.education.currentLevel}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-[#713B4B]/12">
                {portfolioData.education.details.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                  >
                    <dt className="text-xs font-medium text-[#6B4752]">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#2B141C]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: 2x4 Symmetrical Focus & Interests */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#713B4B]/18 bg-[#FFFBF8] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-2 border-b border-[#713B4B]/15 pb-3">
                <h3 className="font-display text-xl font-semibold text-[#2B141C]">
                  Core Interests &amp; Focus
                </h3>
                <span className="font-mono-tabular text-xs font-semibold text-[#A65F70]">
                  08 Areas
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {portfolioData.about.interests.map((interest, idx) => (
                  <div
                    key={interest}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#DDAEAD]/70 bg-[#F7EEE5]/75 px-4 py-3"
                  >
                    <span className="text-sm font-medium text-[#2B141C]">
                      {interest}
                    </span>
                    <span className="font-mono-tabular text-xs font-semibold text-[#713B4B]">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
