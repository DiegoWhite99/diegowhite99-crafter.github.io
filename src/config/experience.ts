// Work history and education, taken from the CV (public/Diego_Fernando_Castelblanco_CV.pdf).

export type Job = {
  role: string;
  org: string;
  period: string;
  current?: boolean;
  metric: { value: string; label: string };
  points: string[];
  tech?: string[];
};

export type Study = { title: string; org: string; status: string; current?: boolean };

export const experience: Record<'en' | 'es', { jobs: Job[]; education: Study[] }> = {
  en: {
    jobs: [
      {
        role: 'AI Agent (AI & Robotics Developer)',
        org: 'Divergency IA (CUN)',
        period: 'May 2026 – Present',
        current: true,
        metric: { value: '10', label: 'AI and robotics projects in 7 months' },
        points: [
          'Autonomous delivery robot built with ROS, Python and TensorFlow.',
          'Four applied-AI solutions: the Píxel voice assistant, WikiIA, Quiromancia AI and a talent-selection system.',
          'Laser engraver presented at ANDICOM 2026.',
          'ORB-SLAM3 on ROS 2 Humble for mapping, localization and autonomous navigation of the Unitree Go2, with conversational AI over WebRTC.',
        ],
        tech: ['ROS 2', 'Python', 'TensorFlow', 'Ollama', 'WebRTC', 'NVIDIA Jetson'],
      },
      {
        role: 'Software Developer (Freelance)',
        org: 'SMED Technology',
        period: 'Jan 2024 – Present',
        current: true,
        metric: { value: '8+', label: 'Docker services on a Linux server I run' },
        points: [
          'Six projects delivered: two client websites and four internal tools, including a CRM for income, expenses and clients.',
          'Self-hosted mail (Mailcow), files (Nextcloud), automation (n8n) and local AI (Ollama) for the CEO and CTO.',
          'Over 100 blog posts a year published automatically with n8n, the Gemini API and WordPress.',
          'Remote access through Tailscale and Cloudflare Tunnel, with no public ports open.',
        ],
        tech: ['Linux', 'Docker', 'n8n', 'Ollama', 'Nextcloud', 'WordPress', 'Cloudflare'],
      },
      {
        role: 'IT Assistant',
        org: 'Eusalud',
        period: 'Jan 2024 – Dec 2024',
        metric: { value: '3,000+', label: 'support tickets in 12 months' },
        points: [
          'About 80 first-level support tickets a week.',
          'User accounts, password resets, and hardware and software incidents.',
          'Preventive and corrective maintenance of computers and Linux systems.',
        ],
        tech: ['Linux'],
      },
      {
        role: 'IT Support',
        org: 'Ministry of Culture of Colombia',
        period: 'Jan 2023 – Jan 2024',
        metric: { value: '2,000+', label: 'support cases in a year, across 3 sites' },
        points: [
          'About 10 cases a day at the Ministry, the National Museum and Casa de Bolívar.',
          'Took part in replacing the computers of about 500 users in 12 days.',
          'Installed and updated institutional software and peripherals.',
        ],
      },
      {
        role: 'Technical Support Intern',
        org: 'ETB (Empresa de Telecomunicaciones de Bogotá)',
        period: 'Nov 2022 – May 2023',
        metric: { value: '100+', label: 'cases during the internship' },
        points: ['Six months supporting the premium business services contracting area.'],
      },
    ],
    education: [
      { title: 'Specialization in Cybersecurity', org: 'CUN', status: 'In progress · expected Dec 2027', current: true },
      { title: 'Systems Engineering', org: 'CUN', status: 'Graduated Oct 2026' },
      { title: 'Software Development Technologist', org: 'CUN', status: '2025' },
      { title: 'Technical Support Technician', org: 'CUN', status: '2024' },
    ],
  },
  es: {
    jobs: [
      {
        role: 'Agente IA (Desarrollador de IA y Robótica)',
        org: 'Divergency IA (CUN)',
        period: 'May 2026 – Actual',
        current: true,
        metric: { value: '10', label: 'proyectos de IA y robótica en 7 meses' },
        points: [
          'Robot de reparto autónomo con ROS, Python y TensorFlow.',
          'Cuatro soluciones de IA aplicada: el asistente de voz Píxel, WikiIA, Quiromancia IA y un sistema de selección de talento.',
          'Grabadora láser presentada en ANDICOM 2026.',
          'ORB-SLAM3 sobre ROS 2 Humble para el mapeo, la localización y la navegación autónoma del Unitree Go2, con IA conversacional vía WebRTC.',
        ],
        tech: ['ROS 2', 'Python', 'TensorFlow', 'Ollama', 'WebRTC', 'NVIDIA Jetson'],
      },
      {
        role: 'Desarrollador de Software (Freelance)',
        org: 'SMED Technology',
        period: 'Ene 2024 – Actual',
        current: true,
        metric: { value: '8+', label: 'servicios en Docker en un servidor Linux que administro' },
        points: [
          'Seis proyectos entregados: dos sitios web para clientes y cuatro herramientas internas, entre ellas un CRM de ingresos, egresos y clientes.',
          'Correo (Mailcow), archivos (Nextcloud), automatización (n8n) e IA local (Ollama) propios para el CEO y el CTO.',
          'Más de 100 noticias al año publicadas solas en el blog con n8n, la API de Gemini y WordPress.',
          'Acceso remoto con Tailscale y Cloudflare Tunnel, sin puertos públicos abiertos.',
        ],
        tech: ['Linux', 'Docker', 'n8n', 'Ollama', 'Nextcloud', 'WordPress', 'Cloudflare'],
      },
      {
        role: 'Auxiliar de Sistemas',
        org: 'Eusalud',
        period: 'Ene 2024 – Dic 2024',
        metric: { value: '3.000+', label: 'tickets de soporte en 12 meses' },
        points: [
          'Cerca de 80 tickets semanales de soporte de primer nivel.',
          'Cuentas de usuario, cambios de contraseña e incidencias de hardware y software.',
          'Mantenimiento preventivo y correctivo de equipos y sistemas Linux.',
        ],
        tech: ['Linux'],
      },
      {
        role: 'Soporte TI',
        org: 'Ministerio de Cultura',
        period: 'Ene 2023 – Ene 2024',
        metric: { value: '2.000+', label: 'casos técnicos en un año, en 3 sedes' },
        points: [
          'Unos 10 casos diarios en el Ministerio, el Museo Nacional y la Casa de Bolívar.',
          'Participé en la renovación de equipos de cerca de 500 usuarios en 12 días.',
          'Instalación y actualización de software institucional y periféricos.',
        ],
      },
      {
        role: 'Practicante de Soporte Técnico',
        org: 'ETB (Empresa de Telecomunicaciones de Bogotá)',
        period: 'Nov 2022 – May 2023',
        metric: { value: '100+', label: 'casos durante la práctica' },
        points: ['Seis meses de soporte al área de contratación de servicios premium empresariales.'],
      },
    ],
    education: [
      { title: 'Especialización en Ciberseguridad', org: 'CUN', status: 'En curso · grado estimado dic. 2027', current: true },
      { title: 'Ingeniería de Sistemas', org: 'CUN', status: 'Graduado en oct. 2026' },
      { title: 'Tecnólogo en Desarrollo de Software', org: 'CUN', status: '2025' },
      { title: 'Técnico en Soporte Técnico', org: 'CUN', status: '2024' },
    ],
  },
};
