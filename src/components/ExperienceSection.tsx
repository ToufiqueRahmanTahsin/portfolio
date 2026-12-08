import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      tabIndex={-1}
      className="relative py-20 sm:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            04 / Experience &amp; Education
          </p>
          <h2 className="text-section-heading mt-3 font-bold text-zinc-50">
            Practical accountability and academic foundation.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Professional Experience */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="surface-panel h-full rounded-3xl border border-white/12 bg-[#0e1116]/80 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-50">
                      {PROFILE.experience.company}
                    </h3>
                    <p className="text-sm text-sky-300 font-medium">
                      {PROFILE.experience.role}
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300">
                  {PROFILE.experience.period}
                </span>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Key Responsibilities
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm sm:text-base text-zinc-300">
                  {PROFILE.experience.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Transferable Engineering Habits
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PROFILE.experience.transferableSkills.map((skill) => (
                    <div
                      key={skill.title}
                      className="rounded-xl border border-white/10 bg-[#090b10] p-4"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                        <ShieldCheck
                          className="h-4 w-4 text-sky-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{skill.title}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Editorial Timeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-panel h-full rounded-3xl border border-white/12 bg-[#0e1116]/80 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-50">
                      Education
                    </h3>
                    <p className="text-sm text-zinc-400">
                      {PROFILE.education.location}
                    </p>
                  </div>
                </div>

                <ol className="relative mt-7 border-l border-white/15 pl-6 space-y-8">
                  <li className="relative">
                    <span
                      className="absolute -left-[1.85rem] top-1 flex h-3 w-3 rounded-full bg-amber-400 ring-4 ring-[#0e1116]"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs text-amber-300">
                      Expected Graduation: {PROFILE.education.graduation}
                    </p>
                    <h4 className="mt-1.5 text-lg font-bold text-zinc-50">
                      {PROFILE.education.institution}
                    </h4>
                    <p className="mt-1 text-sm text-zinc-200">
                      {PROFILE.education.degree}
                    </p>
                    <p className="text-sm text-sky-300">
                      {PROFILE.education.major}
                    </p>
                  </li>

                  <li className="relative">
                    <span
                      className="absolute -left-[1.85rem] top-1 flex h-3 w-3 rounded-full bg-sky-400 ring-4 ring-[#0e1116]"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs text-zinc-400">
                      Academic Performance
                    </p>
                    <p className="mt-1 text-base font-semibold text-zinc-100">
                      WAM: {PROFILE.education.wam}
                    </p>
                    <p className="text-sm text-zinc-400">
                      {PROFILE.education.standing}
                    </p>
                  </li>

                  <li className="relative">
                    <span
                      className="absolute -left-[1.85rem] top-1 flex h-3 w-3 rounded-full bg-zinc-500 ring-4 ring-[#0e1116]"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs text-zinc-400">
                      Relevant Coursework
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {PROFILE.education.coursework.map((course) => (
                        <li
                          key={course}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                        >
                          {course}
                        </li>
                      ))}
                    </ul>
                  </li>
                </ol>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
