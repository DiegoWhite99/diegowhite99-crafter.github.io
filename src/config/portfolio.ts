export interface PortfolioConfig {
  // Personal Information
  personal: {
    name: string;
    title: string;
    subtitle: string;
    greeting: string;
    profilePhoto: string;
    cvUrl?: string;
  };

  // Contact Information
  contact: {
    email: string;
    phone: string;
    location: string;
    social: {
      github: string;
      linkedin: string;
      twitter?: string;
      instagram?: string;
    };
  };

  // About Section
  about: {
    description: string;
    experience: string;
    highlights: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
  };

  // Projects
  projects: Array<{
    title: string;
    description: string;
    image?: string;
    technologies: string[];
    github: string;
    demo?: string;
  }>;

  // Skills
  skills: {
    categories: Array<{
      title: string;
      skills: Array<{
        name: string;
        level: number;
      }>;
    }>;
    technologies: string[];
  };

  // Footer
  footer: {
    copyright: string;
    builtWith: string;
  };

  // Meta Information
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
}

// Language-specific content
const content = {
  en: {
    personal: {
      name: "Diego Fernando Castelblanco",
      title: "Systems Engineer",
      subtitle: "Building ideas with code, automation, and AI",
      greeting: "Hello, I'm",
      profilePhoto: "/profile-photo.jpeg",
      cvUrl: "/Diego_Fernando_Castelblanco_CV.pdf"
    },
    about: {
      description: "I'm Diego Fernando Castelblanco Jimenez, a Systems Engineer with experience in frontend and backend web development, IT support, Linux systems administration, databases, and automation. Currently working as an AI Agent at Divergency IA – CUN, developing applied robotics and AI projects with ROS 2, computer vision (ORB-SLAM3), and conversational AI integrated into robotic platforms (Unitree Go2).",
      experience: "My journey in software development started with a curiosity about how systems and applications work behind the scenes. Today, as a Systems Engineer, I build web applications, automation pipelines, and AI-driven robotics projects — always focused on clarity, scalability, and practical results.",
      highlights: [
        {
          icon: "Code2",
          title: "3+ Years",
          description: "Experience"
        },
        {
          icon: "Users",
          title: "19 Projects",
          description: "projects"
        },
        {
          icon: "Lightbulb",
          title: "Modern Tech",
          description: "tech"
        },
        {
          icon: "Award",
          title: "Quality Focus",
          description: "learning"
        }
      ]
    },
    projects: [
      {
        category: "robotics",
        featured: true,
        title: "Autonomous delivery robot",
        description: "Autonomous delivery robot on an NVIDIA Jetson Orin Nano with ROS 2 Jazzy: 2D lidar and 3D depth-camera mapping, frontier exploration, YOLO11 object detection on the GPU and a web control console.",
        technologies: ["ROS 2", "Python", "NVIDIA Jetson", "RTAB-Map", "YOLO11", "ESP32"],
        github: "https://github.com/DiegoWhite99/Navegation-systema-robot-divelery-",
      },
      {
        category: "ai",
        featured: true,
        title: "WikiIA",
        description: "An encyclopedia of AI models: almost 1,000 models from 85 companies, ranked with real benchmarks, filterable by use and country, with an AI guide that recommends a model. It updates itself in the cloud every 6 hours.",
        image: "/projects/wikiia.webp",
        technologies: ["Python", "Streamlit", "JavaScript"],
        github: "https://github.com/DiegoWhite99/WikiIA",
        demo: "https://wikiia-bl3pec2wdfzvcxdg9jq5aw.streamlit.app/",
      },
      {
        category: "ai",
        title: "Píxel, voice assistant",
        description: "Voice assistant with a robot face, built for a tech fair. It answers to its name and handles reminders, Google Calendar, Gmail, WhatsApp, notes and music, as a phone web app and a Linux and Windows desktop program.",
        image: "/projects/pixel.webp",
        technologies: ["JavaScript", "Python", "Gemini", "PWA"],
        github: "https://github.com/DiegoWhite99/Pixel",
        demo: "https://pixelassitance.web.app",
      },
      {
        category: "ai",
        title: "AI Hardware Matrix",
        description: "Hardware comparison for industrial AI with an agent that writes selection reports for each use case. React 19, TypeScript, Recharts and Firebase, with Claude behind a Cloud Function.",
        image: "/projects/matriz.webp",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase", "Claude"],
        github: "https://github.com/DiegoWhite99/Matriz",
        demo: "https://diegowhite99.github.io/Matriz/",
      },
      {
        category: "ai",
        title: "AGATA, talent selection",
        description: "Talent-selection experiment that reads résumés with AI (Groq) and combines them with an astrological affinity analysis between candidate, leader and company to rank applicants.",
        technologies: ["Python", "Flask", "SQLite", "TypeScript", "Groq"],
        github: "https://github.com/DiegoWhite99/AGATA",
        demo: "https://diegowhite99.pythonanywhere.com/",
      },
      {
        category: "robotics",
        title: "Robot BANG",
        description: "Voice chatbot robot with the five guides of CUN's BANG innovation method: streaming speech recognition and synthesis, an animated face on a TFT screen and servos that gesture in sync.",
        image: "/projects/robot-bang.webp",
        technologies: ["Python", "C++", "Google Cloud Speech", "Gemini", "Piper"],
        github: "https://github.com/DiegoWhite99/Robot_Bang",
      },
      {
        category: "ai",
        title: "Quiromancia AI",
        description: "Kiosk that reads the palm of your hand with AI: the person opens their hand and in under a minute hears the reading and gets it on WhatsApp. Built for Divergency events.",
        image: "/projects/quiromancia.webp",
        technologies: ["Python", "JavaScript", "Firebase", "Computer Vision"],
        github: "https://github.com/DiegoWhite99/Quiromancia--DIvergency",
      },
      {
        category: "robotics",
        title: "Robotics & Applied AI — Unitree Go2",
        description: "SLAM and autonomous navigation project with the Unitree Go2 robot. Configured ORB-SLAM3 on ROS 2 Humble for real-time mapping and localization, and integrated conversational AI into the robotic platform via WebRTC.",
        image: "/unitree.webp",
        technologies: ["ROS 2", "ORB-SLAM3", "WebRTC", "Python", "Linux"],
        github: "https://github.com/DiegoWhite99/Unitreego2",
        demo: "#"
      },
      {
        category: "automation",
        title: "Internal Services Server — SMED Technology",
        description: "Deployed and maintain a self-hosted Linux server (CasaOS) running Docker, n8n, Ollama, and MariaDB, with secure remote access via Tailscale — powering internal automation and a custom Telegram AI agent.",
        image: "/smedblog.png",
        technologies: ["Linux", "Docker", "n8n", "Ollama", "Tailscale"],
        github: "https://github.com/DiegoWhite99/CRM-SMED",
        demo: "#"
      },
      {
        category: "automation",
        title: "Divergency laser engraver",
        description: "Bridge between a web landing page and LaserPecker Design Space, which has no API: it generates one engraving project per name, with QR sign-up and a queue for live events.",
        image: "/projects/laser.webp",
        technologies: ["JavaScript", "Node.js", "Kotlin", "PowerShell"],
        github: "https://github.com/DiegoWhite99/Laserpackert",
        demo: "https://diegowhite99.github.io/Laserpackert/",
      },
      {
        category: "web",
        title: "Robotics lab inventory",
        description: "Inventory and equipment-loan app for the Divergency AI robotics lab, with the same interface running locally on Python and SQLite or online on Netlify. Passwords hashed with PBKDF2.",
        technologies: ["Python", "SQLite", "JavaScript", "Netlify"],
        github: "https://github.com/DiegoWhite99/Inventario-lab-robotica",
      },
      {
        category: "web",
        title: "Ajuliette Alturas",
        description: "Commercial portfolio of certified work-at-height courses.",
        image: "/project-website.png",
        technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
        github: "https://github.com/smed-technology/ajuliettealturas.com",
        demo: "https://ajuliettealturas.com"
      },
      {
        category: "web",
        title: "SMED Technology Website",
        description: "Design and development of the SMED Technology website, featuring contact, e-commerce, and process integration through GLPI",
        image: "/project-smed.jpg",
        technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Node.js", "MySQL", "GLPI"],
        github: "",
        demo: "https://www.smedtech.com.co",
      },
      {
        category: "data",
        title: "ETL — Data Analysis Pipeline",
        description: "An ETL pipeline built with Python and SQL to extract, transform, and load data for analysis — automating cleanup and reporting over structured datasets.",
        image: "/etl.jpg",
        technologies: ["Python", "SQL", "Pandas", "ETL"],
        github: "https://github.com/DiegoWhite99/ETL",
      },
      {
        category: "data",
        title: "Operations research: technician scheduling",
        description: "Optimization model that assigns maintenance jobs to technicians by skill and workload, with sensitivity analysis in Jupyter.",
        technologies: ["Python", "Jupyter", "Pandas", "Optimization"],
        github: "https://github.com/DiegoWhite99/Investigacion_Operaciones",
      },
      {
        category: "web",
        title: "Kenko Wellness",
        description: "Web platform for a health and martial-arts wellness project, built with Laravel (Blade) — memberships, class scheduling, and a clean member-facing experience.",
        technologies: ["Laravel", "PHP", "Blade", "MySQL"],
        image: "/kenko-wellness.webp",
        github: "https://github.com/DiegoWhite99/Kenko-Wellness",
      },
      {
        category: "ai",
        title: "SMED Chatbot",
        description: "A conversational chatbot for SMED Technology that automates customer inquiries and support flows, integrating scripted and AI-assisted responses.",
        technologies: ["JavaScript", "Node.js", "Chatbot", "Automation"],
        image: "/smed-chatbot.webp",
        github: "https://github.com/DiegoWhite99/ChatBoot-Smed",
      },
      {
        category: "robotics",
        title: "Cue and Dash robots",
        description: "Control of Wonder Workshop Dash and Cue robots from Python, a local web app and AI-driven routines.",
        technologies: ["Python", "Jupyter", "HTML"],
        github: "https://github.com/DiegoWhite99/Robots-with-Cue-and-Dasch-",
      },
      {
        category: "web",
        title: "Bank UI — Frontend Simulation",
        description: "A responsive web interface simulating an online banking dashboard, focused on layout, componentization, and a polished, accessible UI.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "/bank-ui.webp",
        github: "https://github.com/DiegoWhite99/Banco-C-T",
      }
    ],
      skills: {
      categories: [
        {
          title: "Frontend",
          skills: [
            { name: "JavaScript", level: 70 },
            { name: "TypeScript", level: 65 },
            { name: "React", level: 60 },
            { name: "Tailwind CSS", level: 75 },
            { name: "HTML", level: 85 },
            { name: "CSS", level: 80 }
          ]
        },
        {
          title: "Backend",
          skills: [
            { name: "Node.js", level: 60 },
            { name: "Python", level: 75},
            { name: "PostgreSQL / SQL", level: 55},
            { name: "Linux", level: 80 },
            { name: "Git", level: 75 }
          ]
        },
        {
          title: "Tools",
          skills: [
            { name: "Docker", level: 50},
            { name: "AWS", level: 35},
            { name: "n8n", level: 60 },
            { name: "Tailscale", level: 55 }
          ]
        },
        {
          title: "Robotics & AI",
          skills: [
            { name: "ROS 2", level: 45},
            { name: "ORB-SLAM3", level: 40},
            { name: "WebRTC", level: 50},
            { name: "Computer Vision", level: 45}
          ]
        }
      ],
      technologies: [
        "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "ROS 2", "ORB-SLAM3", "Linux", "Tailwind CSS", "JavaScript", "n8n", "Tailscale"
      ]
    },
    meta: {
      title: "Diego Castelblanco - Systems Engineer",
      description: "Personal portfolio of Diego Castelblanco, a Systems Engineer specializing in web development, automation, and applied AI/robotics (ROS 2, computer vision, conversational AI).",
      keywords: ["systems engineer", "software development", "robotics", "AI", "ROS2", "automation", "react", "typescript", "web development", "portfolio"]
    }
  },
  es: {
    personal: {
      name: "Diego Fernando Castelblanco",
      title: "Ingeniero de Sistemas",
      subtitle: "Construyendo ideas con código, automatización e IA",
      greeting: "Hola, soy",
      profilePhoto: "/profile-photo.jpeg",
      cvUrl: "/Diego_Fernando_Castelblanco_CV.pdf"
    },
    about: {
      description: "Soy Diego Fernando Castelblanco Jimenez, Ingeniero de Sistemas con experiencia en desarrollo web frontend y backend, soporte IT, administración de sistemas Linux, bases de datos y automatización. Actualmente trabajo como AI Agent en Divergency IA – CUN, desarrollando proyectos aplicados de robótica e IA con ROS 2, visión por computadora (ORB-SLAM3) e IA conversacional integrada en plataformas robóticas (Unitree Go2).",
      experience: "Mi camino en el desarrollo de software comenzó con la curiosidad por entender cómo funcionan los sistemas detrás de escena. Hoy, como Ingeniero de Sistemas, construyo aplicaciones web, pipelines de automatización y proyectos de robótica impulsados por IA — siempre enfocado en claridad, escalabilidad y resultados prácticos.",
      highlights: [
        {
          icon: "Code2",
          title: "3+ Años",
          description:"Experience"
        },
        {
          icon: "Users",
          title: "19 Proyectos",
          description: "projects"
        },
        {
          icon: "Lightbulb",
          title: "Tecnología Moderna",
          description: "tech"
        },
        {
          icon: "Award",
          title: "Enfoque en Calidad",
          description: "learning"
        }
      ]
    },
    projects: [
      {
        category: "robotics",
        featured: true,
        title: "Robot de reparto autónomo",
        description: "Robot de reparto autónomo sobre una NVIDIA Jetson Orin Nano con ROS 2 Jazzy: mapeo 2D con LIDAR y 3D con cámara de profundidad, exploración por fronteras, detección de objetos con YOLO11 en GPU y consola web de control.",
        technologies: ["ROS 2", "Python", "NVIDIA Jetson", "RTAB-Map", "YOLO11", "ESP32"],
        github: "https://github.com/DiegoWhite99/Navegation-systema-robot-divelery-",
      },
      {
        category: "ai",
        featured: true,
        title: "WikiIA",
        description: "Enciclopedia de modelos de IA: casi 1.000 modelos de 85 empresas, con ranking por benchmarks reales, filtros por uso y país, y una guía con IA que recomienda un modelo. Se actualiza sola en la nube cada 6 horas.",
        image: "/projects/wikiia.webp",
        technologies: ["Python", "Streamlit", "JavaScript"],
        github: "https://github.com/DiegoWhite99/WikiIA",
        demo: "https://wikiia-bl3pec2wdfzvcxdg9jq5aw.streamlit.app/",
      },
      {
        category: "ai",
        title: "Píxel, asistente de voz",
        description: "Asistente de voz con cara de robot, hecho para una feria de tecnología. Responde a su nombre y maneja recordatorios, Google Calendar, Gmail, WhatsApp, notas y música, como app web en el celular y programa para Linux y Windows.",
        image: "/projects/pixel.webp",
        technologies: ["JavaScript", "Python", "Gemini", "PWA"],
        github: "https://github.com/DiegoWhite99/Pixel",
        demo: "https://pixelassitance.web.app",
      },
      {
        category: "ai",
        title: "Matriz de Hardware IA",
        description: "Comparador de hardware para IA industrial con un agente que redacta informes de selección según el caso de uso. React 19, TypeScript, Recharts y Firebase, con Claude detrás de una Cloud Function.",
        image: "/projects/matriz.webp",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase", "Claude"],
        github: "https://github.com/DiegoWhite99/Matriz",
        demo: "https://diegowhite99.github.io/Matriz/",
      },
      {
        category: "ai",
        title: "AGATA, selección de talento",
        description: "Experimento de selección de talento que lee hojas de vida con IA (Groq) y las combina con un análisis de afinidad astral entre candidato, líder y empresa para ordenar a los postulantes.",
        technologies: ["Python", "Flask", "SQLite", "TypeScript", "Groq"],
        github: "https://github.com/DiegoWhite99/AGATA",
        demo: "https://diegowhite99.pythonanywhere.com/",
      },
      {
        category: "robotics",
        title: "Robot BANG",
        description: "Robot chatbot de voz con los cinco guías de la metodología de innovación BANG de la CUN: reconocimiento y síntesis de voz, una carita animada en pantalla TFT y servos que gesticulan sincronizados.",
        image: "/projects/robot-bang.webp",
        technologies: ["Python", "C++", "Google Cloud Speech", "Gemini", "Piper"],
        github: "https://github.com/DiegoWhite99/Robot_Bang",
      },
      {
        category: "ai",
        title: "Quiromancia AI",
        description: "Máquina tipo kiosco que lee la palma de la mano con IA: la persona abre la mano y en menos de un minuto escucha su lectura y la recibe en su WhatsApp. Hecha para eventos de Divergency.",
        image: "/projects/quiromancia.webp",
        technologies: ["Python", "JavaScript", "Firebase", "Computer Vision"],
        github: "https://github.com/DiegoWhite99/Quiromancia--DIvergency",
      },
      {
        category: "robotics",
        title: "Robótica e IA Aplicada — Unitree Go2",
        description: "Proyecto de SLAM y navegación autónoma con el robot Unitree Go2. Configuré ORB-SLAM3 en ROS 2 Humble para mapeo y localización en tiempo real, e integré IA conversacional en la plataforma robótica a través de WebRTC.",
        image: "/unitree.webp",
        technologies: ["ROS 2", "ORB-SLAM3", "WebRTC", "Python", "Linux"],
        github: "https://github.com/DiegoWhite99/Unitreego2",
        demo: "#"
      },
      {
        category: "automation",
        title: "Servidor de Servicios Internos — SMED Technology",
        description: "Servidor Linux autohospedado (CasaOS) ejecutando Docker, n8n, Ollama y MariaDB, con acceso remoto seguro a través de Tailscale — potenciando automatización interna y un agente de IA personalizado en Telegram.",
        image: "/smedblog.png",
        technologies: ["Linux", "Docker", "n8n", "Ollama", "Tailscale"],
        github: "https://github.com/DiegoWhite99/CRM-SMED",
        demo: "#"
      },
      {
        category: "automation",
        title: "Grabadora láser Divergency",
        description: "Puente entre una landing web y LaserPecker Design Space, que no tiene API: genera un proyecto de grabado por cada nombre, con registro por QR y cola para eventos en vivo.",
        image: "/projects/laser.webp",
        technologies: ["JavaScript", "Node.js", "Kotlin", "PowerShell"],
        github: "https://github.com/DiegoWhite99/Laserpackert",
        demo: "https://diegowhite99.github.io/Laserpackert/",
      },
      {
        category: "web",
        title: "Inventario del laboratorio de robótica",
        description: "Aplicación de inventario y préstamos de equipos para el laboratorio de robótica de Divergency AI, con la misma interfaz en local (Python y SQLite) o publicada en Netlify. Contraseñas con PBKDF2.",
        technologies: ["Python", "SQLite", "JavaScript", "Netlify"],
        github: "https://github.com/DiegoWhite99/Inventario-lab-robotica",
      },
      {
        category: "web",
        title: "Ajuliette Alturas",
        description: "Portafolio profesional para vendedora de cursos certificados de trabajo en alturas, orientado a la presentación clara de la oferta formativa y al fortalecimiento del proceso comercial.",
        image: "/project-website.png",
        technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
        github: "https://github.com/smed-technology/ajuliettealturas.com",
        demo: "https://ajuliettealturas.com"
      },
      {
        category: "web",
        title: "SMED Technology Website",
        description: "Diseño y desarrollo del sitio web de SMED Technology, con funcionalidades de contacto, comercio electrónico e integración de procesos a través de GLPI",
        image: "/project-smed.jpg",
        technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Node.js", "MySQL", "GLPI"],
        github: "",
        demo: "https://www.smedtech.com.co",
      },
      {
        category: "data",
        title: "ETL — Pipeline de Análisis de Datos",
        description: "Un pipeline ETL construido con Python y SQL para extraer, transformar y cargar datos para su análisis — automatizando la limpieza y los reportes sobre conjuntos de datos estructurados.",
        image: "/etl.jpg",
        technologies: ["Python", "SQL", "Pandas", "ETL"],
        github: "https://github.com/DiegoWhite99/ETL",
      },
      {
        category: "data",
        title: "Investigación de operaciones: asignación de técnicos",
        description: "Modelo de optimización que asigna trabajos de mantenimiento a técnicos según habilidades y carga, con análisis de sensibilidad en Jupyter.",
        technologies: ["Python", "Jupyter", "Pandas", "Optimization"],
        github: "https://github.com/DiegoWhite99/Investigacion_Operaciones",
      },
      {
        category: "web",
        title: "Kenko Wellness",
        description: "Plataforma web para un proyecto de salud y artes marciales, construida con Laravel (Blade) — membresías, agenda de clases y una experiencia limpia para los miembros.",
        technologies: ["Laravel", "PHP", "Blade", "MySQL"],
        image: "/kenko-wellness.webp",
        github: "https://github.com/DiegoWhite99/Kenko-Wellness",
      },
      {
        category: "ai",
        title: "Chatbot SMED",
        description: "Un chatbot conversacional para SMED Technology que automatiza consultas y flujos de soporte al cliente, integrando respuestas guiadas y asistidas por IA.",
        technologies: ["JavaScript", "Node.js", "Chatbot", "Automatización"],
        image: "/smed-chatbot.webp",
        github: "https://github.com/DiegoWhite99/ChatBoot-Smed",
      },
      {
        category: "robotics",
        title: "Robots Cue y Dash",
        description: "Control de robots Wonder Workshop Dash y Cue desde Python, una app web local y rutinas con IA.",
        technologies: ["Python", "Jupyter", "HTML"],
        github: "https://github.com/DiegoWhite99/Robots-with-Cue-and-Dasch-",
      },
      {
        category: "web",
        title: "UI Bancaria — Simulación Frontend",
        description: "Una interfaz web responsiva que simula el panel de un banco en línea, enfocada en el layout, la componentización y una UI pulida y accesible.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "/bank-ui.webp",
        github: "https://github.com/DiegoWhite99/Banco-C-T",
      }
    ],
    skills: {
      categories: [
        {
          title: "Frontend",
          skills: [
            { name: "JavaScript", level: 70 },
            { name: "TypeScript", level: 65 },
            { name: "React", level: 60 },
            { name: "Tailwind CSS", level: 75 },
            { name: "HTML", level: 85 },
            { name: "CSS", level: 80 }
          ]
        },
        {
          title: "Backend",
          skills: [
            { name: "Node.js", level: 60 },
            { name: "Python", level: 75},
            { name: "PostgreSQL / SQL", level: 55},
            { name: "Linux", level: 80 },
            { name: "Git", level: 75 }
          ]
        },
        {
          title: "Tools",
          skills: [
            { name: "Docker", level: 50},
            { name: "AWS", level: 35},
            { name: "n8n", level: 60 },
            { name: "Tailscale", level: 55 }
          ]
        },
        {
          title: "Robotics & AI",
          skills: [
            { name: "ROS 2", level: 45},
            { name: "ORB-SLAM3", level: 40},
            { name: "WebRTC", level: 50},
            { name: "Computer Vision", level: 45}
          ]
        }
      ],
      technologies: [
        "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "ROS 2", "ORB-SLAM3", "Linux", "Tailwind CSS", "JavaScript", "n8n", "Tailscale"
      ]
    },
    meta: {
      title: "Diego Castelblanco - Ingeniero de Sistemas",
      description: "Portfolio personal de Diego Castelblanco, Ingeniero de Sistemas especializado en desarrollo web, automatización e IA/robótica aplicada (ROS 2, visión por computadora, IA conversacional).",
      keywords: ["ingeniero de sistemas", "desarrollo de software", "robótica", "IA", "ROS2", "automatización", "react", "typescript", "desarrollo web", "portfolio"]
    }
  }
};

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Diego Fernando Castelblanco",
    title: "Systems Engineer",
    subtitle: "Building ideas with code, automation, and AI",
    greeting: "Hello, I'm",
    profilePhoto: "/profile-photo.jpeg",
    cvUrl: "/Diego_Fernando_Castelblanco_CV.pdf"
  },

  contact: {
    email: "diegofer.cas.99@gmail.com",
    phone: "+57 (319) 6946997",
    location: "Bogotá, Colombia",
    social: {
      github: "https://github.com/DiegoWhite99",
      linkedin: "https://linkedin.com/in/diegowhite99",
      twitter: "https://x.com/99Diegofer",
      instagram: "https://instagram.com/diego.castelblanco"
    }
  },

  about: {
    description: "Systems Engineer with experience in frontend and backend web development, IT support, Linux systems administration, databases, and automation. Currently working as an AI Agent at Divergency IA – CUN, developing applied robotics and AI projects with ROS 2, computer vision (ORB-SLAM3), and conversational AI integrated into robotic platforms (Unitree Go2).",
    experience: "My journey in software development started with a curiosity about how systems and applications work behind the scenes. Today, as a Systems Engineer, I build web applications, automation pipelines, and AI-driven robotics projects — always focused on clarity, scalability, and practical results.",
    highlights: [
      {
        icon: "Code2",
        title: "3+ Years",
        description: "Professional Experience"
      },
      {
        icon: "Users",
        title: "19 Projects",
        description: "Successfully Delivered"
      },
      {
        icon: "Lightbulb",
        title: "Modern Tech",
        description: "Latest Technologies"
      },
      {
        icon: "Award",
        title: "Quality Focus",
        description: "Best Practices"
      }
    ]
  },

  projects: [
    {
      title: "Ajuliette Alturas",
      description: "Commercial portfolio of certified work-at-height courses",
      image: "/project-website.png",
      technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
      github: "https://github.com/smed-technology/ajuliettealturas.com",
      demo: "https://ajuliettealturas.com"
    },
    {
      title: "Robotics & Applied AI — Unitree Go2",
      description: "SLAM and autonomous navigation project with the Unitree Go2 robot. Configured ORB-SLAM3 on ROS 2 Humble for real-time mapping and localization, and integrated conversational AI into the robotic platform via WebRTC.",
      image: "/unitree.webp",
      technologies: ["ROS 2", "ORB-SLAM3", "WebRTC", "Python", "Linux"],
      github: "https://github.com/DiegoWhite99/Unitreego2",
      demo: "#"
    },
    {
      title: "Internal Services Server — SMED Technology",
      description: "Deployed and maintain a self-hosted Linux server (CasaOS) running Docker, n8n, Ollama, and MariaDB, with secure remote access via Tailscale — powering internal automation and a custom Telegram AI agent.",
      image: "/smedblog.png",
      technologies: ["Linux", "Docker", "n8n", "Ollama", "Tailscale"],
      github: "https://github.com/DiegoWhite99/CRM-SMED",
      demo: "#"
    }
  ],

  skills: {
      categories: [
        {
          title: "Frontend",
          skills: [
            { name: "JavaScript", level: 70 },
            { name: "TypeScript", level: 65 },
            { name: "React", level: 60 },
            { name: "Tailwind CSS", level: 75 },
            { name: "HTML", level: 85 },
            { name: "CSS", level: 80 }
          ]
        },
        {
          title: "Backend",
          skills: [
            { name: "Node.js", level: 60 },
            { name: "Python", level: 75},
            { name: "PostgreSQL / SQL", level: 55},
            { name: "Linux", level: 80 },
            { name: "Git", level: 75 }
          ]
        },
        {
          title: "Tools",
          skills: [
            { name: "Docker", level: 50},
            { name: "AWS", level: 35},
            { name: "n8n", level: 60 },
            { name: "Tailscale", level: 55 }
          ]
        },
        {
          title: "Robotics & AI",
          skills: [
            { name: "ROS 2", level: 45},
            { name: "ORB-SLAM3", level: 40},
            { name: "WebRTC", level: 50},
            { name: "Computer Vision", level: 45}
          ]
        }
      ],
      technologies: [
        "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "ROS 2", "ORB-SLAM3", "Linux", "Tailwind CSS", "JavaScript", "n8n", "Tailscale"
      ]
    },

  footer: {
    copyright: "All rights reserved.",
    builtWith: "Built with ❤️ using React & TypeScript"
  },

  meta: {
    title: "Diego Castelblanco - Systems Engineer",
    description: "Personal portfolio of Diego Castelblanco, a Systems Engineer specializing in web development, automation, and applied AI/robotics (ROS 2, computer vision, conversational AI).",
    keywords: ["systems engineer", "software development", "robotics", "AI", "ROS2", "automation", "react", "typescript", "web development", "portfolio"]
  }
};

// Export the content for use in components
export { content }; 