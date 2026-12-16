import { useEffect, useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { experience } from '@/config/experience';
import { Reveal, SectionHeader } from '@/components/motion';
import { TechChip } from '@/components/TechIcon';

/** 0 → 1 as the list scrolls past a line 60% down the viewport. */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / r.height;
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return [ref, progress] as const;
}

export function Experience() {
  const { t, language } = useLanguage();
  const { jobs, education } = experience[language];
  const [listRef, progress] = useScrollProgress<HTMLOListElement>();
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // A job lights up once the blue line has reached its dot.
  const reached = (i: number) => {
    const list = listRef.current;
    const item = itemRefs.current[i];
    if (!list || !item) return false;
    return progress * list.offsetHeight >= item.offsetTop + 10;
  };

  return (
    <section id="experience" className="bg-surface py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title={t('experience.title')} lead={t('experience.lead')} />

        <ol ref={listRef} className="relative mx-auto mt-16 max-w-5xl md:mt-20">
          {/* the track and its scroll-driven fill */}
          <div aria-hidden className="absolute bottom-0 left-[7px] top-2 w-[2px] rounded-full bg-foreground/10 md:left-[13.4375rem]">
            <div className="w-full rounded-full bg-primary" style={{ height: `${progress * 100}%` }} />
          </div>

          {jobs.map((job, i) => {
            const on = reached(i);
            return (
              <li
                key={job.org + job.period}
                ref={(el) => (itemRefs.current[i] = el)}
                className="relative grid gap-5 pb-12 pl-10 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-12 md:pl-0"
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 transition-all duration-500 md:left-[calc(13.5rem-8px)] ${
                    on ? 'scale-110 border-primary bg-primary' : 'border-foreground/25 bg-surface'
                  }`}
                >
                  {job.current && on && <span className="absolute inset-0 animate-ping rounded-full bg-primary/50" />}
                </span>

                {/* when, and the number that sums the job up */}
                <div className="md:pt-0.5 md:text-right">
                  <p className="text-[0.9375rem] font-medium text-muted-foreground">
                    {job.period}
                    {job.current && (
                      <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 text-[0.75rem] font-semibold text-primary">
                        {t('experience.now')}
                      </span>
                    )}
                  </p>
                  <p
                    className={`type-wide mt-3 text-[2.75rem] font-extrabold leading-none tracking-[-0.03em] transition-colors duration-500 md:text-[2.625rem] ${
                      on ? 'text-foreground' : 'text-foreground/25'
                    }`}
                  >
                    {job.metric.value}
                  </p>
                  <p className="mt-2 text-[0.9375rem] leading-snug text-muted-foreground md:ml-auto md:max-w-[11rem]">{job.metric.label}</p>
                </div>

                <Reveal className="rounded-[1.75rem] bg-background p-7 md:p-9">
                  <h3 className="text-[1.375rem] font-bold leading-tight tracking-[-0.015em] md:text-[1.625rem]">{job.role}</h3>
                  <p className="mt-1 font-medium text-primary">{job.org}</p>
                  <ul className="mt-5 space-y-2.5 text-[1rem] leading-relaxed text-foreground/80">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {job.tech && (
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {job.tech.map((name) => (
                        <TechChip key={name} name={name} />
                      ))}
                    </div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mx-auto mt-24 max-w-5xl">
          <h3 className="text-center text-[1.75rem] font-bold tracking-[-0.02em] md:text-[2rem]">{t('experience.education')}</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {education.map((study, i) => (
              <Reveal as="li" key={study.title} delay={i * 80} className="group rounded-[1.5rem] bg-background p-6">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full transition-colors ${
                    study.current ? 'bg-primary text-primary-foreground' : 'bg-surface text-primary group-hover:bg-primary group-hover:text-primary-foreground'
                  }`}
                >
                  <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <p className="mt-5 font-bold leading-snug">{study.title}</p>
                <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                  {study.org} · {study.status}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
