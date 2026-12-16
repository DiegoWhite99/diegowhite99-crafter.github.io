import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePortfolioContent } from '@/hooks/use-portfolio-content';

const SECTIONS = ['about', 'experience', 'projects', 'stack', 'skills', 'contact'] as const;

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { personal } = usePortfolioContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mobile menu: close on Escape, on resize to desktop, and lock page scroll while open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const nextLanguage = language === 'en' ? 'es' : 'en';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isScrolled || menuOpen ? 'border-b border-border/60 bg-background/70 backdrop-blur-xl backdrop-saturate-150' : 'border-b border-transparent'
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between gap-6 px-6">
        <a href="#home" className="group flex items-center gap-3">
          <img
            src={personal.profilePhoto}
            alt=""
            className="h-8 w-8 rounded-full border-2 border-primary/40 object-cover transition-colors group-hover:border-primary"
          />
          <span className="type-wide whitespace-nowrap text-[0.8rem] font-extrabold tracking-tight sm:text-[0.95rem]">
            <span className="lg:hidden">{personal.name.replace(' Fernando', '')}</span>
            <span className="hidden lg:inline">{personal.name}</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] md:flex">
          {SECTIONS.map((section) => (
            <a key={section} href={`#${section}`} className="relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary hover:after:scale-x-100">
              {t(`nav.${section}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLanguage(nextLanguage)}
            aria-label={language === 'en' ? 'Cambiar a español' : 'Switch to English'}
            className="h-9 rounded-sm px-2.5 text-sm font-semibold transition-colors hover:bg-foreground/10"
          >
            {nextLanguage.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Dark theme' : 'Light theme'}
            className="grid h-9 w-9 place-items-center rounded-sm transition-colors hover:bg-foreground/10"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('nav.close') : t('nav.menu')}
            className="grid h-9 w-9 place-items-center rounded-sm transition-colors hover:bg-foreground/10 md:hidden"
          >
            <span className="relative h-5 w-5">
              <Menu className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${menuOpen ? 'rotate-90 scale-50 opacity-0' : ''}`} />
              <X className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${menuOpen ? '' : '-rotate-90 scale-50 opacity-0'}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="h-[calc(100dvh-4rem)] overflow-y-auto bg-background/80 backdrop-blur-xl backdrop-saturate-150 md:hidden"
      >
        <nav aria-label="Mobile" className="container mx-auto px-6 pb-10 pt-6">
          <ul>
            {(['home', ...SECTIONS] as const).map((section, i) => (
              <li
                key={section}
                className="mobile-menu-item border-b border-border/70"
                style={{ animationDelay: `${i * 45}ms` }}
              >
                <a
                  href={`#${section}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 text-[1.75rem] font-bold tracking-[-0.02em] transition-colors hover:text-primary"
                >
                  {t(`nav.${section}`)}
                </a>
              </li>
            ))}
          </ul>
          {personal.cvUrl && (
            <a
              href={personal.cvUrl}
              download
              className="mobile-menu-item mt-8 inline-flex rounded-full bg-foreground px-6 py-3 font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              style={{ animationDelay: `${(SECTIONS.length + 1) * 45}ms` }}
            >
              {t('home.downloadCv')}
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
