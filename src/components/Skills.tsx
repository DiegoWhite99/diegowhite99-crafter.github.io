import { Monitor, Server, Wrench, Bot, type LucideIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePortfolioContent } from '@/hooks/use-portfolio-content';
import { useInView } from '@/hooks/use-in-view';
import { Reveal, SectionHeader } from '@/components/motion';
import { TechIcon } from '@/components/TechIcon';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  frontend: Monitor,
  backend: Server,
  tools: Wrench,
  roboticsai: Bot,
};

// Level drawn as 10 cells that fill in when the tile scrolls into view.
function LevelCells({ level, delay = 0 }: { level: number; delay?: number }) {
  const filled = Math.max(0, Math.min(10, Math.round(level / 10)));
  return (
    <span role="img" aria-label={`${filled}/10`} className="flex gap-[3px]">
      {Array.from({ length: 10 }, (_, i) => (
        <span
          key={i}
          className={`h-2.5 w-2.5 rounded-[2px] ${i < filled ? 'cell-fill bg-primary' : 'bg-foreground/10'}`}
          style={i < filled ? { animationDelay: `${delay + i * 45}ms` } : undefined}
        />
      ))}
    </span>
  );
}

function CategoryTile({ title, icon: Icon, skills, index }: {
  title: string;
  icon: LucideIcon;
  skills: { name: string; level: number }[];
  index: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  return (
    <Reveal delay={(index % 2) * 100} className="rounded-[1.75rem] bg-background p-6 md:p-8">
      <div ref={ref} data-in-view={inView}>
        <h3 className="flex items-center gap-3 text-[1.25rem] font-bold tracking-[-0.02em]">
          <span className="icon-tile h-10 w-10">
            <Icon className="h-5 w-5" />
          </span>
          {title}
        </h3>
        <ul className="mt-5">
          {skills.map((skill, si) => (
            <li
              key={skill.name}
              className="group/tech -mx-3 flex items-center justify-between gap-6 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface"
            >
              <span className="flex items-center gap-3 font-medium">
                <TechIcon name={skill.name} className="h-5 w-5" />
                {skill.name}
              </span>
              <LevelCells level={skill.level} delay={si * 70} />
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function Skills() {
  const { t } = useLanguage();
  const { skills } = usePortfolioContent();

  const categoryKey = (title: string) => title.toLowerCase().replace(/\s+/g, '').replace(/&/g, '');

  return (
    <section id="skills" className="bg-surface py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title={t('skills.title')} lead={t('skills.lead')} />

        <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
          {skills.categories.map((category, ci) => (
            <CategoryTile
              key={category.title}
              index={ci}
              title={t(`skills.${categoryKey(category.title)}`)}
              icon={CATEGORY_ICONS[categoryKey(category.title)] ?? Wrench}
              skills={category.skills}
            />
          ))}
        </div>
        <p className="mt-8 text-center text-[0.875rem] text-muted-foreground">{t('skills.levelHint')}</p>
      </div>
    </section>
  );
}
