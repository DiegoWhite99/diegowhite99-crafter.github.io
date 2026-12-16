import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.stack': 'Stack',
    'nav.experience': 'Experience',
    'experience.title': 'Experience',
    'experience.lead': 'Five companies in over four years, from the help desk to AI and robotics.',
    'experience.now': 'Now',
    'experience.education': 'Education',
    'nav.menu': 'Open menu',
    'nav.close': 'Close menu',
    'nav.contact': 'Contact',
    
    // Home section
    'home.cta': 'Write to me',
    'home.mapLabel': 'A 3D point cloud that morphs between Python code, a neural network, a Linux server and a mapped room',
    'home.mapCaption': 'One cloud of points, four shapes: the code I write in Python, the AI models I work with, the Linux servers I run, and the rooms my robots map. Click the shape to skip ahead.',
    'home.shape.code': 'Python code',
    'home.shape.neural': 'Neural network',
    'home.shape.server': 'Linux server',
    'home.shape.room': 'Mapped room',
    'stack.title': 'Day to day',
    'stack.description': 'I run my own Linux server with Docker, automate workflows with n8n and Python, and run language models locally with Ollama, reachable anywhere through Tailscale.',
    'stack.replay': 'Replay',
    'stack.hint': 'Your turn: type help and press Enter.',
    'stack.inputLabel': 'Type a command',
    'stack.terminalLabel': 'Example terminal session on a Linux server',
    'home.downloadCv': 'Download CV',
    
    // About section
    'about.title': 'About me',
    'about.lead': 'Web, Linux and AI, from the first line of code to the server it runs on.',
    'about.fact.based': 'Based in',
    'about.fact.now': 'Now',
    'about.fact.nowValue': 'AI Agent at Divergency IA – CUN',
    'about.fact.experience': 'Experience',
    'about.fact.projects': 'Projects',
    'about.fact.languages': 'Works in',
    'about.fact.languagesValue': 'Spanish and English',
    
    // Projects section
    'projects.title': 'Projects',
    'projects.lead': 'Things I have built for clients, for Divergency and SMED Technology, and for myself.',
    'projects.filter.all': 'All',
    'projects.filter.ai': 'AI',
    'projects.filter.robotics': 'Robotics',
    'projects.filter.web': 'Web',
    'projects.filter.data': 'Data and automation',
    'projects.showAll': 'Show all {n} projects',
    'projects.showLess': 'Show fewer',
    'projects.sketch.all': 'Everything I have built: AI, robots, websites and data pipelines.',
    'projects.sketch.ai': 'Local models, agents and voice assistants that answer real questions.',
    'projects.sketch.robotics': 'Robots that map a room and find their own way through it.',
    'projects.sketch.web': 'Websites for real businesses, from the first layout to deployment.',
    'projects.sketch.data': 'Pipelines and automations that move data so nobody has to do it by hand.',
    'projects.viewCode': 'Code',
    'projects.liveDemo': 'Live site',
    
    // Skills section
    'skills.title': 'Skills',
    'skills.lead': 'The tools I use most, and how well I know them.',
    'skills.levelHint': 'Self-assessed level, out of 10',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Tools',
    'skills.roboticsai': 'Robotics & AI',
    
    // Contact section
    'contact.title': 'Get in touch',
    'contact.description': 'Have a project in mind or want to collaborate? I\'d love to hear from you.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.sending': 'Sending...',
    'contact.success': 'Thank you! Your message has been sent.',
    'contact.successDescription': 'I\'ll get back to you as soon as possible.',
    'contact.getInTouch': 'Direct contact',
    'contact.followMe': 'Elsewhere',
    'contact.namePlaceholder': 'Your name',
    'contact.emailPlaceholder': 'your.email@example.com',
    'contact.messagePlaceholder': 'Tell me about your project...',
    'contact.emailLabel': 'Email',
    'contact.locationLabel': 'Location',
    'contact.phoneLabel': 'Phone',
    'contact.githubLabel': 'GitHub',
    'contact.linkedinLabel': 'LinkedIn',
    
    // Footer
    'footer.copyright': 'All rights reserved.',
    'footer.builtWith': 'Built with ❤️ using React & TypeScript',
    
    // About highlights
    'about.highlights.experience': 'Professional Experience',
    'about.highlights.projects': 'Successfully developed projects',
    'about.highlights.tech': 'Latest technologies',
    'about.highlights.learning': 'continuous learning',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Acerca de',
    'nav.projects': 'Proyectos',
    'nav.skills': 'Habilidades',
    'nav.stack': 'Stack',
    'nav.experience': 'Experiencia',
    'experience.title': 'Experiencia',
    'experience.lead': 'Cinco empresas en más de cuatro años, del soporte técnico a la IA y la robótica.',
    'experience.now': 'Actual',
    'experience.education': 'Formación',
    'nav.menu': 'Abrir menú',
    'nav.close': 'Cerrar menú',
    'nav.contact': 'Contacto',
    
    // Home section
    'home.cta': 'Escríbeme',
    'home.mapLabel': 'Una nube de puntos 3D que pasa de código Python a una red neuronal, un servidor Linux y una habitación mapeada',
    'home.mapCaption': 'Una nube de puntos, cuatro formas: el código que escribo en Python, los modelos de IA con los que trabajo, los servidores Linux que administro y las habitaciones que mapean mis robots. Haz clic en la figura para avanzar.',
    'home.shape.code': 'Código Python',
    'home.shape.neural': 'Red neuronal',
    'home.shape.server': 'Servidor Linux',
    'home.shape.room': 'Habitación mapeada',
    'stack.title': 'Mi día a día',
    'stack.description': 'Administro mi propio servidor Linux con Docker, automatizo flujos con n8n y Python, y ejecuto modelos de lenguaje localmente con Ollama, accesibles desde cualquier lugar con Tailscale.',
    'stack.replay': 'Repetir',
    'stack.hint': 'Tu turno: escribe help y presiona Enter.',
    'stack.inputLabel': 'Escribe un comando',
    'stack.terminalLabel': 'Sesión de ejemplo en la terminal de un servidor Linux',
    'home.downloadCv': 'Descargar CV',
    
    // About section
    'about.title': 'Sobre mí',
    'about.lead': 'Web, Linux e IA, desde la primera línea de código hasta el servidor donde corre.',
    'about.fact.based': 'Vivo en',
    'about.fact.now': 'Ahora',
    'about.fact.nowValue': 'Agente de IA en Divergency IA – CUN',
    'about.fact.experience': 'Experiencia',
    'about.fact.projects': 'Proyectos',
    'about.fact.languages': 'Trabajo en',
    'about.fact.languagesValue': 'Español e inglés',
    
    // Projects section
    'projects.title': 'Proyectos',
    'projects.lead': 'Lo que he construido para clientes, para Divergency y SMED Technology, y para mí.',
    'projects.filter.all': 'Todos',
    'projects.filter.ai': 'IA',
    'projects.filter.robotics': 'Robótica',
    'projects.filter.web': 'Web',
    'projects.filter.data': 'Datos y automatización',
    'projects.showAll': 'Ver los {n} proyectos',
    'projects.showLess': 'Ver menos',
    'projects.sketch.all': 'Todo lo que he construido: IA, robots, sitios web y flujos de datos.',
    'projects.sketch.ai': 'Modelos locales, agentes y asistentes de voz que responden preguntas reales.',
    'projects.sketch.robotics': 'Robots que mapean una habitación y encuentran su propio camino.',
    'projects.sketch.web': 'Sitios web para negocios reales, del primer boceto al despliegue.',
    'projects.sketch.data': 'Flujos y automatizaciones que mueven datos para que nadie lo haga a mano.',
    'projects.viewCode': 'Código',
    'projects.liveDemo': 'Sitio en vivo',
    
    // Skills section
    'skills.title': 'Habilidades',
    'skills.lead': 'Las herramientas que más uso y qué tan bien las conozco.',
    'skills.levelHint': 'Nivel autoevaluado, sobre 10',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Herramientas',
    'skills.roboticsai': 'Robótica e IA',
    
    // Contact section
    'contact.title': 'Hablemos',
    'contact.description': '¿Tienes un proyecto en mente o quieres colaborar? Me encantaría escucharte.',
    'contact.name': 'Nombre',
    'contact.email': 'Correo',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar mensaje',
    'contact.sending': 'Enviando...',
    'contact.success': '¡Gracias! Tu mensaje ha sido enviado.',
    'contact.successDescription': 'Te responderé lo antes posible.',
    'contact.getInTouch': 'Contacto directo',
    'contact.followMe': 'En otros sitios',
    'contact.namePlaceholder': 'Tu nombre',
    'contact.emailPlaceholder': 'tu.email@ejemplo.com',
    'contact.messagePlaceholder': 'Cuéntame sobre tu proyecto...',
    'contact.emailLabel': 'Correo',
    'contact.locationLabel': 'Ubicación',
    'contact.phoneLabel': 'Teléfono',
    'contact.githubLabel': 'GitHub',
    'contact.linkedinLabel': 'LinkedIn',
    
    // Footer
    'footer.copyright': 'Todos los derechos reservados.',
    'footer.builtWith': 'Construido con ❤️ usando React & TypeScript',
    
    // About highlights
    'about.highlights.experience': 'Experiencia ',
    'about.highlights.projects': 'Proyectos Desarrollados con Exito',
    'about.highlights.tech': 'Tecnologías Modernas',
    'about.highlights.learning': 'Aprendizaje Continuo',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}