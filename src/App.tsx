import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS, PROFILE } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScrollBottom = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#07080a] text-zinc-100 bg-architectural-grid">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content" tabIndex={-1}>
          <Hero />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <footer className="border-t border-white/10 bg-[#07080a]/95 py-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p className="font-mono text-xs text-zinc-400">
              {PROFILE.name} · {PROFILE.location}
            </p>
            <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-zinc-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-100"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-100"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition-colors hover:text-zinc-100"
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
