import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section id="contact" tabIndex={-1} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="surface-panel rounded-3xl border border-white/12 bg-gradient-to-br from-[#0e131b] via-[#0b0e14] to-[#080a0d] p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
                05 / Contact
              </p>
              <h2 className="text-section-heading mt-3 font-bold text-zinc-50">
                Let&apos;s connect and build reliable software.
              </h2>
              <p className="mt-4 max-w-xl text-base text-zinc-300 leading-relaxed">
                I welcome conversations with software engineering recruiters, engineering teams, and fellow developers regarding internships, software projects, and technical collaboration.
              </p>

              {/* Email + Copy Interaction */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[3rem] items-center gap-2.5 rounded-xl bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300 break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex min-h-[3rem] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-sky-400/50 hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" className="visually-hidden">
                {copied ? 'Email address copied to clipboard.' : ''}
              </div>
            </div>

            {/* External Profiles & CV */}
            <div className="lg:col-span-5 space-y-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[3.5rem] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#090b10] px-4 sm:px-5 py-3.5 transition-colors hover:border-sky-400/50 hover:bg-white/[0.04]"
              >
                <span className="flex min-w-0 flex-1 items-center gap-3">
                  <Github className="h-5 w-5 shrink-0 text-zinc-300" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-zinc-100">
                      GitHub
                    </span>
                    <span className="block break-all font-mono text-xs text-zinc-400">
                      github.com/ToufiqueRahmanTahsin
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[3.5rem] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#090b10] px-4 sm:px-5 py-3.5 transition-colors hover:border-sky-400/50 hover:bg-white/[0.04]"
              >
                <span className="flex min-w-0 flex-1 items-center gap-3">
                  <Linkedin className="h-5 w-5 shrink-0 text-zinc-300" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-zinc-100">
                      LinkedIn
                    </span>
                    <span className="block break-all font-mono text-xs text-zinc-400">
                      linkedin.com/in/toufique-tahsin
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.cvPath}
                download="Toufique_Rahman_Tahsin_CV.pdf"
                className="group flex min-h-[3.5rem] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#090b10] px-4 sm:px-5 py-3.5 transition-colors hover:border-amber-400/50 hover:bg-white/[0.04]"
              >
                <span className="flex min-w-0 flex-1 items-center gap-3">
                  <FileDown className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-zinc-100">
                      Download CV
                    </span>
                    <span className="block break-all font-mono text-xs text-zinc-400">
                      Toufique_Rahman_Tahsin_CV.pdf
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
