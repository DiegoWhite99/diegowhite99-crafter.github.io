import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { runCommand, complete } from '@/lib/terminal-commands';
import { useInView } from '@/hooks/use-in-view';
import { Reveal, SectionHeader } from '@/components/motion';
import { TechChip } from '@/components/TechIcon';

type Line = { cmd?: string; out?: string; ok?: boolean };

const SESSION: Record<'en' | 'es', Line[]> = {
  en: [
    { cmd: 'ssh diego@smed-server' },
    { out: 'Welcome to Ubuntu 24.04 LTS (GNU/Linux x86_64)' },
    { cmd: 'docker ps --format "{{.Names}}  {{.Status}}"' },
    { out: 'n8n       Up 12 days\nollama    Up 12 days\nmariadb   Up 12 days' },
    { cmd: 'python3 etl.py --source reports/' },
    { out: 'extract   done\ntransform done\nload      done', ok: true },
    { cmd: 'ollama run llama3 "Summarize today\'s support tickets"' },
    { out: 'Three tickets about printer access, one VPN request. All answered by the Telegram agent.' },
  ],
  es: [
    { cmd: 'ssh diego@smed-server' },
    { out: 'Welcome to Ubuntu 24.04 LTS (GNU/Linux x86_64)' },
    { cmd: 'docker ps --format "{{.Names}}  {{.Status}}"' },
    { out: 'n8n       Up 12 days\nollama    Up 12 days\nmariadb   Up 12 days' },
    { cmd: 'python3 etl.py --source reports/' },
    { out: 'extract   done\ntransform done\nload      done', ok: true },
    { cmd: 'ollama run llama3 "Resume los tickets de soporte de hoy"' },
    { out: 'Tres tickets sobre acceso a impresoras y una solicitud de VPN. Todos respondidos por el agente de Telegram.' },
  ],
};

const PROMPT = 'diego@smed-server:~$';

function useTyping(lines: Line[], run: number, active: boolean) {
  // progress = [line index, characters typed in that line]
  const [progress, setProgress] = useState<[number, number]>([0, 0]);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress([lines.length, 0]);
      return;
    }
    setProgress([0, 0]);
    let line = 0;
    let char = 0;
    let timer = 0;
    const step = () => {
      if (line >= lines.length) return;
      const l = lines[line];
      if (l.cmd && char < l.cmd.length) {
        char += 1;
        setProgress([line, char]);
        timer = window.setTimeout(step, 22 + Math.random() * 40);
        return;
      }
      line += 1;
      char = 0;
      setProgress([line, 0]);
      const next = lines[line];
      timer = window.setTimeout(step, next?.cmd ? 650 : 280);
    };
    timer = window.setTimeout(step, 400);
    return () => window.clearTimeout(timer);
  }, [lines, run, active]);

  return progress;
}

export function Terminal() {
  const { t, language, setLanguage } = useLanguage();
  const { toggleTheme } = useTheme();
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [run, setRun] = useState(0);
  const lines = SESSION[language];
  const [lineIdx, chars] = useTyping(lines, run, inView);
  const done = lineIdx >= lines.length;

  // Interactive part, available once the scripted session has finished.
  const [entries, setEntries] = useState<{ id: number; cmd: string; out: ReactNode }[]>([]);
  const [cleared, setCleared] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, lineIdx, chars]);

  const replay = () => {
    setEntries([]);
    setCleared(false);
    setRun((n) => n + 1);
  };

  const submit = () => {
    const cmd = input;
    setInput('');
    setHIdx(-1);
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 50));
    if (cmd.trim().toLowerCase() === 'clear') {
      setEntries([]);
      setCleared(true);
      return;
    }
    const out = runCommand(cmd, {
      lang: language,
      toggleTheme,
      setLanguage,
      clear: () => undefined,
    });
    setEntries((e) => [...e, { id: nextId.current++, cmd, out }]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    } else if (e.key === 'Tab') {
      const completion = complete(input);
      if (completion) {
        e.preventDefault();
        setInput(completion + ' ');
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = Math.min(hIdx + 1, history.length - 1);
      if (i >= 0) {
        setHIdx(i);
        setInput(history[i]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(i);
      setInput(i >= 0 ? history[i] : '');
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
      setCleared(true);
    }
  };

  return (
    <section id="stack" className="bg-surface py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title={t('stack.title')} lead={t('stack.description')} />
        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {['Linux', 'Python', 'Docker', 'n8n', 'Ollama', 'Tailscale', 'PostgreSQL'].map((tool) => (
            <TechChip key={tool} name={tool} />
          ))}
        </Reveal>

        <div className="mx-auto mt-14 max-w-4xl">
          <div ref={ref} className="terminal-3d">
            <div className="terminal-window overflow-hidden rounded-2xl border border-white/10 bg-[#0A0F14] text-[#DCE2DC] shadow-[0_40px_80px_-30px_hsl(196_100%_41%/0.45)]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-3 w-3 rounded-full bg-primary" />
                  <span className="h-3 w-3 rounded-full bg-white/25" />
                  <span className="h-3 w-3 rounded-full bg-white/25" />
                </span>
                <span className="text-[0.8125rem] text-white/55">bash</span>
                <button
                  type="button"
                  onClick={replay}
                  disabled={!done}
                  aria-label={t('stack.replay')}
                  title={t('stack.replay')}
                  className="grid h-7 w-7 place-items-center rounded-sm text-white/60 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
              <div
                ref={screenRef}
                role="log"
                aria-label={t('stack.terminalLabel')}
                onClick={() => done && window.getSelection()?.isCollapsed && inputRef.current?.focus()}
                className="h-[24rem] cursor-text overflow-y-auto whitespace-pre-wrap break-words p-5 font-mono text-[0.8125rem] leading-[1.7] [scrollbar-color:rgb(255_255_255/0.2)_transparent] sm:h-[26rem] sm:text-[0.875rem]"
              >
                {!cleared &&
                  lines.slice(0, Math.min(lineIdx + 1, lines.length)).map((l, i) => {
                    const current = i === lineIdx;
                    if (l.cmd) {
                      const text = current ? l.cmd.slice(0, chars) : l.cmd;
                      return (
                        <div key={i}>
                          <span className="text-[#3CCBFF]">{PROMPT}</span> {text}
                          {current && <span className="terminal-caret" aria-hidden />}
                        </div>
                      );
                    }
                    return (
                      <div key={i} className={l.ok ? 'text-[#7FE0A8]' : 'text-white/70'}>
                        {l.out}
                      </div>
                    );
                  })}
                {done && !cleared && entries.length === 0 && (
                  <div className="text-white/45">{t('stack.hint')}</div>
                )}
                {entries.map((e) => (
                  <div key={e.id}>
                    <div>
                      <span className="text-[#3CCBFF]">{PROMPT}</span> {e.cmd}
                    </div>
                    {e.out !== null && e.out !== undefined && <div className="text-white/80">{e.out}</div>}
                  </div>
                ))}
                {done && (
                  <label className="flex items-center gap-2">
                    <span className="shrink-0 text-[#3CCBFF]">{PROMPT}</span>
                    <input
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={onKeyDown}
                      aria-label={t('stack.inputLabel')}
                      autoComplete="off"
                      autoCapitalize="off"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="send"
                      className="min-w-0 flex-1 bg-transparent text-base text-white caret-[#3CCBFF] outline-none sm:text-[0.875rem]"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
