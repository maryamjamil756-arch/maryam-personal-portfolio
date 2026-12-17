import { portfolioData } from '../data/portfolioData';

export function ProjectsSection() {
  return (
    <section id="projects" className="min-h-[calc(100vh-8.5rem)] bg-[#F7EEE5] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[#A65F70]">
            Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2B141C] sm:text-4xl">
            Academic &amp; Learning Projects
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${
                idx === 3
                  ? 'border-[#713B4B]/35 bg-[#FFFBF8]'
                  : 'border-[#713B4B]/18 bg-[#FFFBF8]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-semibold text-[#713B4B]">
                    {project.label}
                  </span>
                  <span className="font-mono-tabular text-xs font-semibold text-[#A65F70]">
                    {project.index}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-semibold text-[#2B141C] sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#6B4752]">
                  {project.description}
                </p>
              </div>

              <p className="mt-5 border-t border-[#713B4B]/12 pt-3.5 text-xs font-medium text-[#2B141C]">
                {project.topics.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
