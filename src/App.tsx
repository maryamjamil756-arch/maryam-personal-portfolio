import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar, PortfolioPage } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndEducation } from './components/AboutAndEducation';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ArtifactsSection } from './components/ArtifactsSection';
import { AiExplorationSection } from './components/AiExplorationSection';
import { AiAssistantSection } from './components/AiAssistantSection';
import { ContactFooter } from './components/ContactFooter';

const VALID_PAGES: PortfolioPage[] = [
  'home',
  'about',
  'skills',
  'projects',
  'journey',
  'ask-ai',
  'contact',
];

function getInitialPage(): PortfolioPage {
  const hash = window.location.hash.replace('#', '') as PortfolioPage;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PortfolioPage>(getInitialPage);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PortfolioPage;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      } else if (!hash) {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  function navigateTo(page: PortfolioPage) {
    setActivePage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F7EEE5] text-[#2B141C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#713B4B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F7EEE5]"
      >
        Skip to main content
      </a>

      <Navbar activePage={activePage} onNavigate={navigateTo} />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && <Hero onNavigate={navigateTo} />}
            {activePage === 'about' && <AboutAndEducation />}
            {activePage === 'skills' && <SkillsSection />}
            {activePage === 'projects' && <ProjectsSection />}
            {activePage === 'journey' && (
              <>
                <ArtifactsSection />
                <AiExplorationSection />
              </>
            )}
            {activePage === 'ask-ai' && <AiAssistantSection />}
            {activePage === 'contact' && <ContactFooter />}
          </motion.div>
        </AnimatePresence>
      </main>

      {activePage !== 'contact' && (
        <footer className="border-t border-[#713B4B]/15 bg-[#F7EEE5] py-5">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#6B4752] sm:flex-row sm:px-6 lg:px-8">
            <p>Maryam Jamil · BS Artificial Intelligence, BZU Multan</p>
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="cursor-pointer font-semibold text-[#713B4B] hover:text-[#A65F70] hover:underline"
            >
              Get in Touch →
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
