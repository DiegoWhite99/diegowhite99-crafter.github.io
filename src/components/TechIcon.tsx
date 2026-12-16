import type { SimpleIcon } from 'simple-icons';
import {
  siJavascript, siTypescript, siReact, siTailwindcss, siHtml5, siCss, siNodedotjs, siPython,
  siPostgresql, siLinux, siGit, siDocker, siN8n, siTailscale, siRos, siWebrtc, siOpencv, siOllama,
  siMysql, siMariadb, siPandas, siLaravel, siPhp, siNvidia, siEspressif, siStreamlit, siPwa,
  siGooglegemini, siFirebase, siClaude, siFlask, siSqlite, siGooglecloud, siKotlin, siNetlify,
  siJupyter, siBootstrap, siCplusplus, siTensorflow, siWordpress, siNextcloud, siCloudflare,
} from 'simple-icons';
import {
  Cloud, Eye, Workflow, MessageSquare, Ticket, Sigma, Map, ScanEye, Mic, Terminal, Cpu, Database,
  ScanLine, Code2, type LucideIcon,
} from 'lucide-react';

const BRANDS: Record<string, SimpleIcon> = {
  javascript: siJavascript, typescript: siTypescript, react: siReact, 'tailwind css': siTailwindcss,
  html: siHtml5, css: siCss, 'node.js': siNodedotjs, python: siPython, 'postgresql / sql': siPostgresql,
  postgresql: siPostgresql, sql: siPostgresql, linux: siLinux, git: siGit, docker: siDocker, n8n: siN8n,
  tailscale: siTailscale, 'ros 2': siRos, webrtc: siWebrtc, 'computer vision': siOpencv, ollama: siOllama,
  mysql: siMysql, mariadb: siMariadb, pandas: siPandas, laravel: siLaravel, php: siPhp, blade: siLaravel,
  'nvidia jetson': siNvidia, esp32: siEspressif, streamlit: siStreamlit, pwa: siPwa, gemini: siGooglegemini,
  firebase: siFirebase, claude: siClaude, flask: siFlask, sqlite: siSqlite, 'google cloud speech': siGooglecloud,
  kotlin: siKotlin, netlify: siNetlify, jupyter: siJupyter, bootstrap: siBootstrap, 'c++': siCplusplus,
  tensorflow: siTensorflow, wordpress: siWordpress, nextcloud: siNextcloud, cloudflare: siCloudflare,
};

const GENERIC: Record<string, LucideIcon> = {
  aws: Cloud, 'orb-slam3': ScanLine, etl: Workflow, automation: Workflow, chatbot: MessageSquare,
  glpi: Ticket, optimization: Sigma, 'rtab-map': Map, yolo11: ScanEye, piper: Mic, powershell: Terminal,
  groq: Cpu, 'data analysis': Database,
};

// Brand colors that would vanish on a dark or light background stay monochrome.
function usableBrandColor(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum > 0.18 && lum < 0.85 ? `#${hex}` : undefined;
}

/** Technology logo: monochrome at rest, brand color when its parent `.group/tech` is hovered. */
export function TechIcon({ name, className = 'h-4 w-4' }: { name: string; className?: string }) {
  const key = name.toLowerCase();
  const brand = BRANDS[key];
  if (brand) {
    const color = usableBrandColor(brand.hex);
    return (
      <svg
        role="img"
        aria-hidden
        viewBox="0 0 24 24"
        className={`${className} shrink-0 fill-current transition-colors duration-200 group-hover/tech:[color:var(--brand)]`}
        style={color ? ({ '--brand': color } as React.CSSProperties) : undefined}
      >
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = GENERIC[key] ?? Code2;
  return <Icon aria-hidden className={`${className} shrink-0 transition-colors duration-200 group-hover/tech:text-primary`} />;
}

/** A technology chip: logo + name. */
export function TechChip({ name }: { name: string }) {
  return (
    <span className="group/tech inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-1 text-[0.8125rem] font-medium text-foreground/80 ring-1 ring-border transition-colors hover:text-foreground hover:ring-foreground/30">
      <TechIcon name={name} className="h-3.5 w-3.5" />
      {name}
    </span>
  );
}
