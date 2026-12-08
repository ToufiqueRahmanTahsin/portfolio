import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, GitBranch, GraduationCap, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const pillars = [
    {
      icon: Layers,
      title: 'Object-Oriented Design',
      detail:
        'Structuring multi-class Java and C++ systems around clear responsibilities, inheritance, and maintainability.',
    },
    {
      icon: GitBranch,
      title: 'Collaborative Git Workflows',
      detail:
        'Coordinating tasks, reviewing AI-assisted and peer code, and integrating team contributions safely with Git.',
    },
    {
      icon: BookOpen,
      title: 'Server-Side & Application Logic',
      detail:
        'Applying data structures, searching algorithms, and debugging discipline to build dependable software.',
    },
  ];

  return (
    <section
      id="about"
      tabIndex={-1}
      className="relative py-20 sm:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
              01 / About Me
            </p>
            <h2 className="text-section-heading mt-3 font-bold text-zinc-50">
              Building practical software with strong engineering fundamentals.
            </h2>

            <div className="mt-6 space-y-4 max-w-2xl text-base text-zinc-300 leading-relaxed">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Engineering Pillars */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="surface-panel rounded-xl border border-white/10 bg-[#0e1116]/75 p-4"
                  >
                    <Icon className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-semibold text-zinc-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Academic Specification */}
          <div className="lg:col-span-5">
            <div className="surface-panel h-full rounded-2xl border border-white/12 bg-gradient-to-b from-[#0e1116] to-[#0a0c10] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    <GraduationCap className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    Academic Profile
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {PROFILE.education.graduation}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-zinc-50">
                  {PROFILE.education.institution}
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  {PROFILE.education.degree}
                </p>
                <p className="text-sm text-sky-300 font-medium">
                  {PROFILE.education.major}
                </p>

                <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs text-amber-200/80">
                      Weighted Average Mark
                    </span>
                    <span className="font-display text-2xl font-bold text-amber-300">
                      {PROFILE.education.wam}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-300">
                    {PROFILE.education.standing}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Relevant Coursework
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {PROFILE.education.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-8 border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
                Sydney, NSW · Open to software engineering opportunities
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
