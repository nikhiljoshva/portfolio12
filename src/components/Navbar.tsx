import {useEffect, useState} from 'react';
import {motion, AnimatePresence, useScroll, useSpring} from 'motion/react';
import {Menu, X, ArrowUpRight} from 'lucide-react';
import {NAV_LINKS, PORTFOLIO_PROFILE} from '../data/portfolioData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...NAV_LINKS.map((l) => l.id), 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {rootMargin: '-38% 0px -52% 0px', threshold: 0.01}
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href: string, id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      <header
        className={`no-print fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-surface border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home', 'home');
            }}
            className="font-display text-base font-bold tracking-tight text-white transition-colors hover:text-violet-300 whitespace-nowrap shrink-0 sm:text-lg"
          >
            {PORTFOLIO_PROFILE.brandLogo}
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href, link.id);
                  }}
                  className={`group relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {link.label}
                  {/* Hover underline */}
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-violet-400 to-sky-400 transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact', 'contact');
              }}
              className={`hidden items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 lg:inline-flex ${
                activeId === 'contact'
                  ? 'border-violet-400/60 bg-violet-600 text-white shadow-[0_0_24px_rgba(139,92,246,0.4)]'
                  : 'border-white/15 bg-white/5 text-zinc-100 hover:border-violet-400/50 hover:bg-violet-600/20'
              }`}
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200 transition-colors hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          style={{scaleX}}
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-gradient-to-r from-violet-500 via-purple-400 to-sky-400"
        />
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="no-print glass-surface fixed inset-x-0 top-[73px] z-30 border-b border-white/10 px-6 py-6 shadow-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {[...NAV_LINKS, {label: 'Contact', href: '#contact', id: 'contact'}].map(
                (item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      initial={{opacity: 0, x: -12}}
                      animate={{opacity: 1, x: 0}}
                      transition={{delay: idx * 0.04, duration: 0.22}}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href, item.id);
                      }}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-violet-500/15 text-white border border-violet-400/30'
                          : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    </motion.a>
                  );
                }
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
