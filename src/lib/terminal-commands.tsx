import type { ReactNode } from 'react';
import { content, portfolioConfig } from '@/config/portfolio';
import { experience } from '@/config/experience';

export type Lang = 'en' | 'es';

export type CommandContext = {
  lang: Lang;
  toggleTheme: () => void;
  setLanguage: (l: Lang) => void;
  clear: () => void;
};

type Command = {
  describe: Record<Lang, string>;
  run: (args: string[], ctx: CommandContext) => ReactNode;
  hidden?: boolean;
};

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel="noopener noreferrer"
    className="text-[#3CCBFF] underline decoration-[#3CCBFF]/40 underline-offset-2 hover:decoration-[#3CCBFF]"
  >
    {children}
  </a>
);

const Dim = ({ children }: { children: ReactNode }) => <span className="text-white/45">{children}</span>;
const Hi = ({ children }: { children: ReactNode }) => <span className="font-bold text-white">{children}</span>;
const Ok = ({ children }: { children: ReactNode }) => <span className="text-[#7FE0A8]">{children}</span>;

const tr = (lang: Lang, en: string, es: string) => (lang === 'es' ? es : en);

const bar = (level: number) => {
  const n = Math.max(0, Math.min(10, Math.round(level / 10)));
  return '█'.repeat(n) + '░'.repeat(10 - n);
};

const open = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

type Project = (typeof content)['en']['projects'][number] & { category?: string; demo?: string };

const CATEGORIES = ['ai', 'robotics', 'web', 'data'];

export const COMMANDS: Record<string, Command> = {
  help: {
    describe: { en: 'list the available commands', es: 'lista los comandos disponibles' },
    run: (_a, { lang }) => (
      <>
        {tr(lang, 'Available commands:', 'Comandos disponibles:')}
        {'\n'}
        {Object.entries(COMMANDS)
          .filter(([, c]) => !c.hidden)
          .map(([name, c]) => (
            <span key={name}>
              {'  '}
              <Hi>{name.padEnd(10)}</Hi>
              <Dim>{c.describe[lang]}</Dim>
              {'\n'}
            </span>
          ))}
        <Dim>{tr(lang, 'Tip: Tab autocompletes, ↑ and ↓ browse history.', 'Tip: Tab autocompleta, ↑ y ↓ recorren el historial.')}</Dim>
      </>
    ),
  },
  whoami: {
    describe: { en: 'who I am, in one line', es: 'quién soy, en una línea' },
    run: (_a, { lang }) => {
      const p = content[lang].personal;
      return (
        <>
          <Hi>{p.name}</Hi> · {p.title} · {portfolioConfig.contact.location}
        </>
      );
    },
  },
  about: {
    describe: { en: 'a short bio', es: 'una bio corta' },
    run: (_a, { lang }) => content[lang].about.description,
  },
  projects: {
    describe: { en: 'my projects; filter with ai, robotics, web or data', es: 'mis proyectos; filtra con ai, robotics, web o data' },
    run: (args, { lang }) => {
      const filter = args[0]?.toLowerCase();
      if (filter && !CATEGORIES.includes(filter)) {
        return tr(lang, `Unknown category "${filter}". Use: ${CATEGORIES.join(', ')}`, `Categoría "${filter}" no existe. Usa: ${CATEGORIES.join(', ')}`);
      }
      const list = (content[lang].projects as Project[]).filter(
        (p) => !filter || p.category === filter || (filter === 'data' && p.category === 'automation'),
      );
      return (
        <>
          {list.map((p) => (
            <span key={p.title}>
              <Ok>▸</Ok> <Hi>{p.title}</Hi> <Dim>[{p.category}]</Dim>
              {'\n    '}
              {p.github && <A href={p.github}>code</A>}
              {p.github && p.demo && p.demo !== '#' && <Dim> · </Dim>}
              {p.demo && p.demo !== '#' && <A href={p.demo}>{tr(lang, 'live', 'en vivo')}</A>}
              {'\n'}
            </span>
          ))}
          <Dim>
            {list.length} {tr(lang, 'projects. See them all in the Projects section.', 'proyectos. Míralos todos en la sección Proyectos.')}
          </Dim>
        </>
      );
    },
  },
  experience: {
    describe: { en: 'where I have worked', es: 'dónde he trabajado' },
    run: (_a, { lang }) => (
      <>
        {experience[lang].jobs.map((j) => (
          <span key={j.org + j.period}>
            <Dim>{j.period}</Dim>
            {'\n  '}
            <Hi>{j.role}</Hi> <span className="text-[#3CCBFF]">@ {j.org}</span>
            {'\n  '}
            <Ok>{j.metric.value}</Ok> {j.metric.label}
            {'\n'}
          </span>
        ))}
      </>
    ),
  },
  skills: {
    describe: { en: 'skills with self-assessed level', es: 'habilidades con nivel autoevaluado' },
    run: (_a, { lang }) => (
      <>
        {content[lang].skills.categories.map((c) => (
          <span key={c.title}>
            <Hi>{c.title}</Hi>
            {'\n'}
            {c.skills.map((s) => (
              <span key={s.name}>
                {'  '}
                {s.name.padEnd(18)}
                <span className="text-[#3CCBFF]">{bar(s.level)}</span>
                {'\n'}
              </span>
            ))}
          </span>
        ))}
      </>
    ),
  },
  contact: {
    describe: { en: 'how to reach me', es: 'cómo contactarme' },
    run: (_a, { lang }) => {
      const c = portfolioConfig.contact;
      return (
        <>
          {tr(lang, 'email    ', 'correo   ')}
          <A href={`mailto:${c.email}`}>{c.email}</A>
          {'\n'}
          {tr(lang, 'phone    ', 'teléfono ')}
          <A href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>{c.phone}</A>
          {'\n'}
          {'github   '}
          <A href={c.social.github}>{c.social.github.replace('https://', '')}</A>
          {'\n'}
          {'linkedin '}
          <A href={c.social.linkedin}>{c.social.linkedin.replace('https://', '')}</A>
        </>
      );
    },
  },
  cv: {
    describe: { en: 'download my CV (PDF)', es: 'descarga mi hoja de vida (PDF)' },
    run: (_a, { lang }) => {
      const url = content[lang].personal.cvUrl;
      if (url) {
        const a = document.createElement('a');
        a.href = url;
        a.download = '';
        a.click();
      }
      return (
        <>
          <Ok>{tr(lang, 'Downloading CV…', 'Descargando la hoja de vida…')}</Ok>{' '}
          {url && <A href={url}>{url.split('/').pop()}</A>}
        </>
      );
    },
  },
  github: {
    describe: { en: 'open my GitHub', es: 'abre mi GitHub' },
    run: (_a, { lang }) => {
      open(portfolioConfig.contact.social.github);
      return <Ok>{tr(lang, 'Opening GitHub…', 'Abriendo GitHub…')}</Ok>;
    },
  },
  neofetch: {
    describe: { en: 'system info, portfolio edition', es: 'info del sistema, edición portafolio' },
    run: (_a, { lang }) => {
      const c = content[lang];
      const logo = [' ____   ____ ', '|  _ \\ / ___|', '| | | | |    ', '| |_| | |___ ', '|____/ \\____|', '             ', '             '];
      const info: [string, string][] = [
        ['', 'diego@portfolio'],
        [tr(lang, 'Role', 'Rol'), c.personal.title],
        [tr(lang, 'Location', 'Ubicación'), portfolioConfig.contact.location],
        [tr(lang, 'Uptime', 'Uptime'), c.about.highlights[0]?.title ?? ''],
        [tr(lang, 'Languages', 'Lenguajes'), 'Python, TypeScript, JavaScript, SQL'],
        [tr(lang, 'Runs on', 'Corre en'), 'Linux, Docker, Ollama, n8n'],
        [tr(lang, 'Projects', 'Proyectos'), String(c.projects.length)],
      ];
      return (
        <>
          {logo.map((l, i) => (
            <span key={i}>
              <span className="text-[#3CCBFF]">{l}</span>
              {'   '}
              {info[i] && (info[i][0] ? <><Hi>{info[i][0]}</Hi>: {info[i][1]}</> : <Hi>{info[i][1]}</Hi>)}
              {'\n'}
            </span>
          ))}
          {'                '}
          {['#0A0F14', '#3CCBFF', '#7FE0A8', '#F5F5F7', '#0099D1', '#6E6E73'].map((col) => (
            <span key={col} style={{ background: col }}>{'   '}</span>
          ))}
        </>
      );
    },
  },
  ls: {
    describe: { en: 'list files', es: 'lista archivos' },
    run: () => (
      <>
        <span className="text-[#3CCBFF]">projects/</span>
        {'  about.txt  skills.txt  contact.txt  cv.pdf'}
      </>
    ),
  },
  cat: {
    describe: { en: 'read a file, e.g. cat about.txt', es: 'lee un archivo, ej. cat about.txt' },
    run: (args, ctx) => {
      const map: Record<string, string> = { 'about.txt': 'about', 'skills.txt': 'skills', 'contact.txt': 'contact', 'cv.pdf': 'cv' };
      const target = map[args[0] ?? ''];
      if (!target) return tr(ctx.lang, `cat: ${args[0] ?? ''}: No such file. Try ls`, `cat: ${args[0] ?? ''}: no existe. Prueba ls`);
      return COMMANDS[target].run([], ctx);
    },
  },
  theme: {
    describe: { en: 'switch light/dark theme', es: 'cambia tema claro/oscuro' },
    run: (_a, { lang, toggleTheme }) => {
      toggleTheme();
      return <Ok>{tr(lang, 'Theme switched.', 'Tema cambiado.')}</Ok>;
    },
  },
  lang: {
    describe: { en: 'switch language (en/es)', es: 'cambia idioma (en/es)' },
    run: (args, { lang, setLanguage }) => {
      const next = (args[0] === 'en' || args[0] === 'es' ? args[0] : lang === 'en' ? 'es' : 'en') as Lang;
      setLanguage(next);
      return <Ok>{next === 'es' ? 'Idioma: español.' : 'Language: English.'}</Ok>;
    },
  },
  clear: {
    describe: { en: 'clear the screen', es: 'limpia la pantalla' },
    run: (_a, { clear }) => {
      clear();
      return null;
    },
  },
  sudo: {
    hidden: true,
    describe: { en: '', es: '' },
    run: (_a, { lang }) =>
      tr(lang, 'diego is not in the sudoers file. This incident will be reported. 🙂', 'diego no está en el archivo sudoers. Este incidente será reportado. 🙂'),
  },
  echo: {
    hidden: true,
    describe: { en: '', es: '' },
    run: (args) => args.join(' '),
  },
  date: {
    hidden: true,
    describe: { en: '', es: '' },
    run: (_a, { lang }) => new Date().toLocaleString(lang === 'es' ? 'es-CO' : 'en-US'),
  },
};

export function runCommand(input: string, ctx: CommandContext): ReactNode {
  const [name, ...args] = input.trim().split(/\s+/);
  if (!name) return null;
  const cmd = COMMANDS[name.toLowerCase()];
  if (!cmd) {
    return tr(ctx.lang, `command not found: ${name}. Type help to see what I can do.`, `comando no encontrado: ${name}. Escribe help para ver lo que puedo hacer.`);
  }
  return cmd.run(args, ctx);
}

export function complete(partial: string): string | null {
  const p = partial.trim().toLowerCase();
  if (!p || p.includes(' ')) return null;
  const hits = Object.keys(COMMANDS).filter((c) => !COMMANDS[c].hidden && c.startsWith(p));
  return hits.length === 1 ? hits[0] : null;
}
