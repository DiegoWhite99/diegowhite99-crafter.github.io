import { MapPin, Briefcase, Languages } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { portfolioConfig } from '@/config/portfolio';
import { usePortfolioContent } from '@/hooks/use-portfolio-content';
import { getIconComponent } from '@/lib/icon-utils';
import { Reveal, SectionHeader, Tilt } from '@/components/motion';

export function About() {
  const { t } = useLanguage();
  const { about, personal } = usePortfolioContent();

  const facts = [
    { icon: MapPin, label: t('about.fact.based'), value: portfolioConfig.contact.location },
    { icon: Briefcase, label: t('about.fact.now'), value: t('about.fact.nowValue') },
    { icon: Languages, label: t('about.fact.languages'), value: t('about.fact.languagesValue') },
  ];

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title={t('about.title')} lead={t('about.lead')} />

        <div className="mx-auto mt-14 grid max-w-6xl gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <Tilt className="h-full overflow-hidden rounded-[1.75rem]">
              <img
                src={personal.profilePhoto}
                alt={personal.name}
                width={480}
                height={600}
                loading="lazy"
                className="h-full max-h-[34rem] w-full object-cover lg:max-h-none"
              />
            </Tilt>
          </Reveal>

          <Reveal delay={80} className="tile p-7 md:p-10 lg:col-span-8">
            <p className="text-[1.1875rem] leading-[1.65] tracking-[-0.01em]">{about.description}</p>
            <p className="mt-5 leading-[1.7] text-muted-foreground">{about.experience}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div>
                    <dt className="text-[0.8125rem] text-muted-foreground">{label}</dt>
                    <dd className="font-semibold leading-snug">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          {about.highlights.map((highlight, i) => {
            const Icon = getIconComponent(highlight.icon);
            return (
              <Reveal
                key={highlight.icon}
                delay={140 + i * 80}
                className="group tile p-6 transition-colors duration-300 hover:bg-foreground hover:text-background lg:col-span-2"
              >
                <span className="icon-tile">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-6 text-[1.375rem] font-bold leading-tight tracking-[-0.02em]">{highlight.title}</p>
                <p className="mt-1 text-[0.875rem] leading-snug opacity-70">
                  {t(`about.highlights.${highlight.description.toLowerCase().replace(/\s+/g, '')}`)}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
