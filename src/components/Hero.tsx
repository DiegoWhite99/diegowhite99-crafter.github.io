import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { portfolioConfig } from '@/config/portfolio';
import { usePortfolioContent } from '@/hooks/use-portfolio-content';
import { PointCloud } from '@/components/PointCloud';
import { trackSpotlight } from '@/components/motion';

export function Hero() {
  const { t } = useLanguage();
  const { contact } = portfolioConfig;
  const { personal } = usePortfolioContent();

  const socials = [
    { href: contact.social.github, label: 'GitHub', icon: Github, external: true },
    { href: contact.social.linkedin, label: 'LinkedIn', icon: Linkedin, external: true },
    { href: `mailto:${contact.email}`, label: 'Email', icon: Mail, external: false },
  ];

  return (
    <section id="home" className="blueprint" onPointerMove={trackSpotlight}>
      <div className="h-[48vh] min-h-[340px] max-h-[26rem] md:h-[58vh] md:min-h-[420px] md:max-h-[40rem]">
        <PointCloud
          label={t('home.mapLabel')}
          shapeNames={[t('home.shape.code'), t('home.shape.neural'), t('home.shape.server'), t('home.shape.room')]}
        />
      </div>

      <div className="container mx-auto px-6 pb-16 pt-6 md:pb-20">
        <h1 className="type-wide text-[2.6rem] font-extrabold leading-[0.95] sm:text-[3.6rem] lg:text-[clamp(4rem,7.4vw,7rem)]">
          {personal.name}
        </h1>
        <div className="mt-5 h-[3px] w-16 bg-primary" aria-hidden />

        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-[38rem]">
            <p className="text-balance text-[1.3125rem] font-semibold leading-snug">
              {personal.title}. {personal.subtitle}.
            </p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">{t('home.mapCaption')}</p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full px-7 bg-foreground font-semibold text-background hover:bg-primary hover:text-primary-foreground"
              >
                <a href="#contact">{t('home.cta')}</a>
              </Button>
              {personal.cvUrl && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-7 border-foreground bg-transparent font-semibold hover:border-primary hover:bg-transparent hover:text-primary"
                >
                  <a href={personal.cvUrl} download>
                    {t('home.downloadCv')}
                  </a>
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              {socials.map(({ href, label, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="icon-tile hover:-translate-y-0.5"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <a
          href="#about"
          aria-label={t('nav.about')}
          className="mx-auto mt-12 hidden h-10 w-10 place-items-center rounded-full border border-foreground/20 text-muted-foreground transition-colors hover:border-primary hover:text-primary md:grid"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
