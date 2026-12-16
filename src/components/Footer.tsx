import { useLanguage } from '@/contexts/LanguageContext';
import { usePortfolioContent } from '@/hooks/use-portfolio-content';

export function Footer() {
  const { t } = useLanguage();
  const { personal } = usePortfolioContent();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8 text-[0.9375rem]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <p>
              © {currentYear} {personal.name}. {t('footer.copyright')}
            </p>
          </div>
          <nav aria-label="Site" className="flex gap-5 mb-4 md:mb-0">
            <a href="/about/" className="text-link">About</a>
            <a href="/contact/" className="text-link">Contact</a>
            <a href="/terms/" className="text-link">Terms</a>
          </nav>
          <div className="text-muted-foreground">
            {t('footer.builtWith')}
          </div>
        </div>
      </div>
    </footer>
  );
}