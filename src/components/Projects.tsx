import { useMemo, useState } from 'react';
import { Github, ExternalLink, Brain, Bot, Globe, BarChart3, type LucideIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePortfolioContent } from '@/hooks/use-portfolio-content';
import { Reveal, SectionHeader } from '@/components/motion';
import { TechChip } from '@/components/TechIcon';
import { DaVinciSketch, type StudyName } from '@/components/DaVinciSketch';
import { useInView } from '@/hooks/use-in-view';

type Project = ReturnType<typeof usePortfolioContent>['projects'][number] & {
  category?: string;
  featured?: boolean;
  image?: string;
  demo?: string;
};

const FILTERS = ['all', 'ai', 'robotics', 'web', 'data'] as const;
type Filter = (typeof FILTERS)[number];

const CATEGORY_ICON: Record<string, LucideIcon> = {
  ai: Brain,
  robotics: Bot,
  web: Globe,
  data: BarChart3,
  automation: BarChart3,
};

const matches = (p: Project, f: Filter) =>
  f === 'all' || p.category === f || (f === 'data' && p.category === 'automation');

const INITIAL = 8;

// The notebook sketch that stands for each area of work.
const STUDY: Record<string, StudyName> = {
  all: 'code',
  ai: 'neural',
  robotics: 'map',
  web: 'web',
  data: 'server',
  automation: 'server',
};

/** Draws the sketch only once it scrolls into view, so the animation is seen. */
function SketchWhenVisible({ study, className }: { study: StudyName; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  return (
    <div ref={ref} className={className}>
      {inView && <DaVinciSketch study={study} className="h-full w-full" />}
    </div>
  );
}

function Cover({ project, featured }: { project: Project; featured: boolean }) {
  const [failed, setFailed] = useState(false);

  if (project.image && !failed) {
    return (
      <img
        src={project.image}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <div className="blueprint grid h-full w-full place-items-center" aria-hidden>
      <SketchWhenVisible
        study={STUDY[project.category ?? 'web'] ?? 'web'}
        className={`transition-transform duration-700 group-hover:scale-[1.04] ${featured ? 'h-[82%] w-[70%]' : 'h-[84%] w-[76%]'}`}
      />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useLanguage();
  const featured = !!project.featured;
  const hasDemo = !!project.demo && project.demo !== '#';
  const Icon = CATEGORY_ICON[project.category ?? 'web'] ?? Globe;

  return (
    <Reveal
      as="article"
      delay={(index % 3) * 90}
      className={`group flex flex-col overflow-hidden rounded-[1.75rem] bg-surface transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] ${
        featured ? 'lg:col-span-3' : 'lg:col-span-2'
      }`}
    >
      <div className={`overflow-hidden ${featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
        <Cover project={project} featured={featured} />
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-primary">
          <Icon className="h-3.5 w-3.5" aria-hidden />
          {t(`projects.filter.${project.category === 'automation' ? 'data' : project.category}`)}
        </p>
        <h3 className={`mt-2 font-bold leading-tight tracking-[-0.02em] ${featured ? 'text-[1.75rem]' : 'text-[1.3rem]'}`}>
          {project.title}
        </h3>
        <p className={`mt-3 leading-relaxed text-muted-foreground ${featured ? '' : 'line-clamp-4'}`}>
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, featured ? 7 : 5).map((tech) => (
            <TechChip key={tech} name={tech} />
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-[0.875rem] font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Github className="h-4 w-4" aria-hidden />
              {t('projects.viewCode')}
            </a>
          )}
          {hasDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-semibold text-primary ring-1 ring-primary/40 transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ExternalLink className="h-4 w-4" aria-hidden />
              {t('projects.liveDemo')}
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const { projects } = usePortfolioContent();
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState(false);

  const list = projects as Project[];
  const filtered = useMemo(() => list.filter((p) => matches(p, filter)), [list, filter]);
  const visible = filter === 'all' && !expanded ? filtered.slice(0, INITIAL) : filtered;

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title={t('projects.title')} lead={t('projects.lead')} />

        <div role="tablist" aria-label={t('projects.title')} className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => {
            const count = list.filter((p) => matches(p, f)).length;
            const active = filter === f;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(f);
                  setExpanded(false);
                }}
                className={`rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors ${
                  active ? 'bg-foreground text-background' : 'bg-surface text-foreground/80 hover:text-foreground'
                }`}
              >
                {t(`projects.filter.${f}`)} <span className={active ? 'opacity-60' : 'text-muted-foreground'}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-center gap-6 overflow-hidden rounded-[1.75rem] bg-surface px-6 py-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-12 md:px-12">
          <SketchWhenVisible key={filter} study={STUDY[filter]} className="mx-auto aspect-[420/340] w-full max-w-[17rem] md:max-w-none" />
          <p key={`c-${filter}`} aria-live="polite" className="animate-label-in text-balance text-center text-[1.5rem] font-semibold leading-snug tracking-[-0.015em] md:text-left md:text-[2rem]">
            {t(`projects.sketch.${filter}`)}
          </p>
        </div>

        <div key={filter} className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {visible.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {filter === 'all' && filtered.length > INITIAL && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="rounded-full px-6 py-3 text-[0.9375rem] font-semibold ring-1 ring-foreground/20 transition-colors hover:bg-foreground hover:text-background"
            >
              {expanded ? t('projects.showLess') : t('projects.showAll').replace('{n}', String(filtered.length))}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
