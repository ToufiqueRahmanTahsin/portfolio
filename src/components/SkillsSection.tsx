import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Cpu, Wrench } from 'lucide-react';
import { PROFILE, type SkillItem } from '../data/portfolio';

type FilterCategory = 'All' | SkillItem['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Languages',
  'Tools & Platforms',
  'Technical Concepts',
];

const CATEGORY_ICONS: Record<SkillItem['category'], typeof Code2> = {
  Languages: Code2,
  'Tools & Platforms': Wrench,
  'Technical Concepts': Cpu,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [activeSkill, setActiveSkill] = useState<SkillItem>(PROFILE.skills[0]);
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills =
    selectedCategory === 'All'
      ? PROFILE.skills
      : PROFILE.skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="relative py-20 sm:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
              02 / Technical Skills
            </p>
            <h2 className="text-section-heading mt-3 font-bold text-zinc-50">
              Verified languages, tools, and engineering foundations.
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap sm:flex-nowrap shrink-0 gap-1 rounded-xl border border-white/10 bg-[#0e1116] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    const nextList =
                      category === 'All'
                        ? PROFILE.skills
                        : PROFILE.skills.filter((s) => s.category === category);
                    if (nextList.length > 0 && !nextList.some((s) => s.name === activeSkill.name)) {
                      setActiveSkill(nextList[0]);
                    }
                  }}
                  className={`relative min-h-[2.5rem] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-zinc-50'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/10 border border-white/15"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Skill Matrix */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2.5">
              {filteredSkills.map((skill) => {
                const Icon = CATEGORY_ICONS[skill.category];
                const isSelected = activeSkill.name === skill.name;
                return (
                  <motion.button
                    key={skill.name}
                    type="button"
                    layout={!prefersReducedMotion}
                    onClick={() => setActiveSkill(skill)}
                    onMouseEnter={() => setActiveSkill(skill)}
                    aria-pressed={isSelected}
                    className={`group inline-flex min-h-[2.85rem] items-center gap-2.5 rounded-xl border px-4 py-2 text-left text-sm font-medium transition-all ${
                      isSelected
                        ? 'border-sky-400/60 bg-sky-400/12 text-zinc-50 shadow-[0_0_24px_rgba(56,189,248,0.12)]'
                        : 'border-white/10 bg-[#0e1116]/80 text-zinc-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-zinc-100'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isSelected
                          ? 'text-sky-400'
                          : 'text-zinc-500 group-hover:text-zinc-300'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{skill.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Skill Context Inspector */}
          <div className="lg:col-span-4">
            <div
              aria-live="polite"
              className="surface-panel h-full rounded-2xl border border-white/12 bg-[#0e1116]/90 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-sky-400">
                    {activeSkill.category}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    Selected Skill
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-zinc-50">
                  {activeSkill.name}
                </h3>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                  {activeSkill.summary}
                </p>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Applied In
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeSkill.appliedIn.map((context) => (
                      <li
                        key={context}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                      >
                        {context}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 font-mono text-[11px] text-zinc-500">
                Select any badge to inspect where it is used.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
