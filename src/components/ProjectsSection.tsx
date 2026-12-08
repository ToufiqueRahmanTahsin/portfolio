import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Code2, Cpu, Gamepad2, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { AntColonyPreview } from './projects/AntColonyPreview';
import { DungeonEscapePreview } from './projects/DungeonEscapePreview';
import { LibrarySystemPreview } from './projects/LibrarySystemPreview';
import { TrafficLightPreview } from './projects/TrafficLightPreview';

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [antTab, setAntTab] = useState<'overview' | 'architecture'>('overview');

  const antColony = PROFILE.projects[0];
  const dungeonEscape = PROFILE.projects[1];
  const librarySystem = PROFILE.projects[2];
  const trafficLight = PROFILE.projects[3];

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="relative py-20 sm:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            03 / Featured Projects
          </p>
          <h2 className="text-section-heading mt-3 font-bold text-zinc-50">
            Interactive engineering showcases.
          </h2>
          <p className="mt-4 text-base text-zinc-400 leading-relaxed">
            Each project below includes an interactive browser simulation built to demonstrate its core mechanics, data structures, and control flow.
          </p>
        </div>

        {/* 1. Flagship Featured Project: Ant Colony Simulation */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="surface-panel mt-12 overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-br from-[#0e131b] via-[#0b0e14] to-[#080a0e] p-6 sm:p-8 lg:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/12 px-3 py-1 font-mono text-xs font-medium text-sky-300">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Featured Flagship · {antColony.techBadge}</span>
              </span>
              <span className="font-mono text-xs text-zinc-400">
                {antColony.context}
              </span>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Ant Colony Simulation details"
              className="inline-flex rounded-lg border border-white/10 bg-[#07080a] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={antTab === 'overview'}
                onClick={() => setAntTab('overview')}
                className={`min-h-[2.25rem] rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                  antTab === 'overview'
                    ? 'bg-white/10 text-zinc-50'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Leadership &amp; Scope
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={antTab === 'architecture'}
                onClick={() => setAntTab('architecture')}
                className={`min-h-[2.25rem] rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                  antTab === 'architecture'
                    ? 'bg-white/10 text-zinc-50'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                OOP Architecture
              </button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <AntColonyPreview />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-50">
                  {antColony.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {antColony.summary}
                </p>

                {antTab === 'overview' ? (
                  <ul className="mt-6 space-y-3">
                    {antColony.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <dl className="mt-6 space-y-3">
                    {antColony.architectureNotes.map((note) => (
                      <div
                        key={note.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                      >
                        <dt className="font-mono text-xs font-semibold text-sky-300">
                          {note.label}
                        </dt>
                        <dd className="mt-1 text-xs sm:text-sm text-zinc-300">
                          {note.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {antColony.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>

        {/* 2. Dungeon Escape Game: Asymmetric Interactive Showcase */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="surface-panel mt-8 rounded-3xl border border-white/12 bg-[#0e1116]/75 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-medium text-amber-300">
                  <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dungeonEscape.techBadge}</span>
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {dungeonEscape.context}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-zinc-50">
                {dungeonEscape.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {dungeonEscape.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {dungeonEscape.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {dungeonEscape.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <DungeonEscapePreview />
            </div>
          </div>
        </motion.article>

        {/* 3 & 4. Library Search System + Traffic Light Simulation */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Library Search and Storage System */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="surface-panel flex flex-col justify-between rounded-3xl border border-white/12 bg-[#0e1116]/75 p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs font-medium text-sky-300">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{librarySystem.techBadge}</span>
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {librarySystem.context}
                </span>
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-bold text-zinc-50">
                {librarySystem.title}
              </h3>
              <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                {librarySystem.summary}
              </p>

              <div className="mt-6">
                <LibrarySystemPreview />
              </div>

              <ul className="mt-5 space-y-2">
                {librarySystem.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {librarySystem.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </motion.article>

          {/* Traffic Light Simulation */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="surface-panel flex flex-col justify-between rounded-3xl border border-white/12 bg-[#0e1116]/75 p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{trafficLight.techBadge}</span>
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {trafficLight.context}
                </span>
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-bold text-zinc-50">
                {trafficLight.title}
              </h3>
              <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                {trafficLight.summary}
              </p>

              <div className="mt-6">
                <TrafficLightPreview />
              </div>

              <ul className="mt-5 space-y-2">
                {trafficLight.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {trafficLight.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
