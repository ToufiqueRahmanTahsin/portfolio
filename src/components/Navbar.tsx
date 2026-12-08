import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, FileDown } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync mobile drawer open/close state with IntersectionObserver
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
    const handleFallbackScroll = () => {
      if (!sheet.offsetWidth) return;
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / sheet.offsetWidth));
      dialog.style.setProperty('--drawer-backdrop', String(ratio));
    };

    if (!supportsScrollTimeline) {
      scroller.addEventListener('scroll', handleFallbackScroll, { passive: true });
    }

    const threshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry || !dialog.open) return;
        if (entry.intersectionRatio < threshold) {
          dialog.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.98) {
          setDrawerOpen(true);
        }
      },
      { root: dialog, threshold: [threshold, 0.98] }
    );

    observer.observe(sheet);

    return () => {
      observer.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener('scroll', handleFallbackScroll);
      }
    };
  }, []);

  const openDrawer = async () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    dialog.showModal();
    setDrawerOpen(true);

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }

    scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller || !dialog.open) return;
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };

  const handleDrawerLinkClick = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
      setDrawerOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#07080a]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem]">
          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 rounded-lg py-1.5 pr-2 text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-sky-300"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-md border border-sky-400/35 bg-sky-400/10 font-mono text-xs font-semibold text-sky-300 transition-colors group-hover:border-sky-300/60"
              aria-hidden="true"
            >
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline font-display tracking-tight">
              Toufique Tahsin
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="primary-nav-links flex items-center gap-1 rounded-full border border-white/10 bg-[#0e1116]/80 px-1.5 py-1 backdrop-blur-md">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`primary-nav-link relative inline-flex min-h-[2.25rem] items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'target-current text-zinc-50'
                          : 'text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.cvPath}
              download="Toufique_Rahman_Tahsin_CV.pdf"
              className="hidden sm:inline-flex min-h-[2.5rem] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition-colors hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-200"
            >
              <FileDown className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>CV</span>
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex md:hidden min-h-[2.75rem] min-w-[2.75rem] items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-100 transition-colors hover:bg-white/10"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Navigation menu"
        className="mobile-drawer"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="mobile-drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Mobile navigation"
            className="mobile-drawer-sheet p-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Navigation
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex min-h-[2.75rem] min-w-[2.75rem] items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-6 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleDrawerLinkClick}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex min-h-[3rem] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-sky-400/12 text-sky-300 border border-sky-400/30'
                          : 'text-zinc-300 hover:bg-white/5 hover:text-zinc-100 border border-transparent'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-2 w-2 rounded-full bg-sky-400"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-6 border-t border-white/10">
              <a
                href={PROFILE.cvPath}
                download="Toufique_Rahman_Tahsin_CV.pdf"
                onClick={handleDrawerLinkClick}
                className="flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
