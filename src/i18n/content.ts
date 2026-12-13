export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];

export const site = {
  url: 'https://tinnlaroli.dev',
  name: 'Martín Lara Olivares',
  handle: 'tinnlaroli',
  email: 'martinlaraolivares@gmail.com',
  /** CV público (sin datos sensibles). Reemplaza el archivo en public/cv/ para actualizarlo. */
  cv: '/cv/Martin_Lara_Olivares_CV.pdf',
  socials: {
    github: 'https://github.com/tinnlaroli',
    linkedin: 'https://www.linkedin.com/in/martinlaraolivares',
    instagram: 'https://www.instagram.com/tinnlaroli',
    facebook: 'https://www.facebook.com/tinnlaroli',
  },
  /** Perfiles de juego. Añade `steam` o `epic` cuando tengas el ID: se muestran solos. */
  gaming: [
    { platform: 'Xbox', id: 'tinn505', href: 'https://play.xbox.com/user/tinn505' },
    // { platform: 'Steam', id: 'TU_ID', href: 'https://steamcommunity.com/id/TU_ID' },
    // { platform: 'Epic Games', id: 'TU_USUARIO', href: '' },
  ] as { platform: string; id: string; href?: string }[],
};

export const blogPaths: Record<Lang, string> = { es: '/blog/', en: '/en/blog/' };

export const paths: Record<Lang, string> = { es: '/', en: '/en/' };
export const locales: Record<Lang, string> = { es: 'es-MX', en: 'en-US' };

export type ProjectId = 'welltur' | 'smartur' | 'kalev';

export interface Project {
  id: ProjectId;
  name: string;
  year: string;
  category: string;
  label: string;
  lead: string;
  description: string;
  role: string;
  team: string;
  stats?: { value: string; count?: number; decimals?: number; label: string }[];
  tags: string[];
  link: { href: string; label: string };
  award?: string;
}

const shared = {
  stack: [
    'TypeScript', 'React', 'Astro', 'Python', 'Flutter', 'Node.js', 'FastAPI',
    'PostgreSQL', 'Docker', 'scikit-learn', 'Linux', 'GitHub Actions',
  ],
  interests: ['Star Wars', 'Marvel', 'Minecraft', 'Stardew Valley', 'Duki', 'Arctic Monkeys', 'twenty one pilots'],
};

export const content = {
  es: {
    meta: {
      title: 'Martín Lara Olivares (tinnlaroli) · Desarrollador de Software en Veracruz',
      description:
        'Portafolio de Martín Lara Olivares (tinnlaroli), desarrollador de software en Córdoba, Veracruz. Proyectos WELLTUR y SMARTUR, formación en la UTCV, blog y CV.',
      ogAlt: 'Martín Lara Olivares — Desarrollador de software',
      jobTitle: 'Desarrollador de software',
    },
    a11y: {
      skip: 'Saltar al contenido',
      home: 'Martín Lara, inicio',
      nav: 'Navegación principal',
      language: 'Idioma',
      switchTo: 'Ver en inglés',
      themeDark: 'Cambiar a tema oscuro',
      themeLight: 'Cambiar a tema claro',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      close: 'Cerrar',
      newTab: '(se abre en una pestaña nueva)',
      enlarge: 'Ampliar imagen',
    },
    nav: [
      { href: '#proyectos', label: 'Proyectos' },
      { href: '#sobre-mi', label: 'Sobre mí' },
      { href: '#trayectoria', label: 'Trayectoria' },
      { href: '#contacto', label: 'Contacto' },
    ],
    ids: { projects: 'proyectos', field: 'en-el-camino', about: 'sobre-mi', journey: 'trayectoria', contact: 'contacto' },
    hero: {
      status: 'Abierto a colaborar',
      location: 'Córdoba, Veracruz · MX',
      titleA: 'Código',
      titleB: 'que deja huella',
      titleC: 'en personas, comunidades y sectores.',
      lede:
        'Soy Martín Lara, desarrollador de software y estudiante de Ingeniería en Desarrollo y Gestión de Software. Convierto retos reales en productos digitales útiles, especialmente cuando la tecnología puede impulsar a las comunidades.',
      primary: 'Ver proyectos',
      secondary: 'Hablemos',
      focus: ['Liderazgo técnico', 'Producto', 'Datos'],
      noteTop: 'Construyo con intención',
      portraitAlt: 'Retrato de Martín Lara Olivares',
      scroll: 'Desliza para explorar',
    },
    stackLabel: 'Stack con el que trabajo',
    intro: {
      eyebrow: 'Una idea guía mi trabajo',
      statement: 'No se trata solo de que funcione. Se trata de que le sirva a alguien.',
      aside: 'Código con propósito, en equipo.',
    },
    projects: {
      eyebrow: 'Trabajo seleccionado',
      title: 'Ideas que ya están',
      accent: 'en movimiento.',
      text: 'Proyectos multidisciplinarios donde producto, software y datos se encuentran con necesidades locales.',
      roleLabel: 'Rol',
      teamLabel: 'Equipo',
      stackLabel: 'Tecnologías',
      featured: 'Proyecto destacado',
      items: [
        {
          id: 'welltur',
          name: 'WELLTUR',
          year: '2026',
          category: 'Turismo + bienestar',
          label: 'Proyecto destacado',
          lead: 'Recomendaciones de bienestar pensadas para personas reales y destinos locales.',
          description:
            'Lideré el desarrollo de una plataforma que recomienda experiencias wellness mediante una app móvil y un motor de recomendación propio. Coordiné un equipo de TI y Turismo, diseñé el flujo de datos y desarrollé modelos que conectan preferencias, estrés y lugares.',
          role: 'Líder de desarrollo',
          team: 'TI + Turismo',
          stats: [
            { value: '137', count: 137, label: 'encuestas analizadas' },
            { value: '1,121', count: 1121, label: 'negocios en el catálogo' },
            { value: '80%', count: 80, label: 'precisión en top 5' },
          ],
          tags: ['Python', 'pandas', 'scikit-learn', 'Flutter', 'FastAPI'],
          link: { href: 'https://github.com/tinnlaroli', label: 'Conocer el proyecto' },
          award: 'Acreditación internacional a MILSET Brasil 2027 · ExpoCiencias Nacional',
        },
        {
          id: 'smartur',
          name: 'SMARTUR',
          year: '2025',
          category: 'Turismo inteligente',
          label: 'Plataforma digital',
          lead: 'Tecnología para descubrir lo mejor de las Altas Montañas de Veracruz.',
          description:
            'Lideré el desarrollo con un equipo de TI y Turismo: desde la API y el panel de gestión hasta la app móvil y el recomendador híbrido. Configuré la infraestructura para que los servicios trabajaran en conjunto y pudieran crecer.',
          role: 'Líder de desarrollo',
          team: 'TI + Turismo',
          stats: [
            { value: '6', count: 6, label: 'servicios desplegados' },
            { value: '3', count: 3, label: 'productos conectados' },
            { value: '2025', label: 'ExpoCiencias Nacional' },
          ],
          tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Flutter'],
          link: { href: 'https://github.com/tinnlaroli/SMARTUR', label: 'Ver repositorio en GitHub' },
          award: 'Acreditado a ExpoCiencias Nacional 2025',
        },
        {
          id: 'kalev',
          name: 'KALEV',
          year: '2024',
          category: 'EdTech',
          label: 'Primeros productos',
          lead: 'Aprendizaje de primaria convertido en una experiencia interactiva.',
          description:
            'Desarrollé una aplicación educativa para niñas y niños de primaria, combinando desarrollo Android y Angular. El proyecto fue acreditado a ExpoCiencias Estatal 2024 y me acercó al diseño de productos centrados en sus usuarios.',
          role: 'Desarrollador',
          team: 'Proyecto académico',
          tags: ['Android', 'Angular', 'TypeScript', 'Educación'],
          link: { href: 'https://github.com/tinnlaroli/KALEV', label: 'Ver proyecto en GitHub' },
          award: 'Acreditado a ExpoCiencias Estatal 2024',
        },
      ] as Project[],
      art: {
        smartur: { meta: 'Altas Montañas · Veracruz', tagline: 'Turismo con inteligencia local', logoAlt: 'Logotipo de SMARTUR' },
        kalev: { meta: 'Tecnología para aprender', tagline: 'Aprender haciendo' },
        welltur: { resultsAlt: 'Visualización de resultados y evaluación de WELLTUR', archAlt: 'Diagrama de la arquitectura técnica de WELLTUR' },
      },
    },
    field: {
      eyebrow: 'En el camino',
      title: 'Ideas que salen',
      accent: 'del laboratorio.',
      text: 'Proyectos, aprendizajes y personas que me han acompañado en el camino.',
      items: [
        { caption: 'WELLTUR · ExpoCiencias Estatal 2026', alt: 'Martín y su equipo presentan WELLTUR en ExpoCiencias Estatal 2026' },
        { caption: 'ExpoCiencias Nacional · 2026', alt: 'Martín con su acreditación de ExpoCiencias Nacional 2026' },
        { caption: 'Compartiendo lo que aprendo · GitHub', alt: 'Martín impartiendo una presentación sobre GitHub' },
      ],
    },
    about: {
      eyebrow: 'La persona detrás del código',
      title: 'Curiosidad, colaboración y',
      accent: 'muchas ganas de hacer.',
      cta: 'Conectemos en LinkedIn',
      lead:
        'Soy de Córdoba, Veracruz. Me entusiasma aprender junto a personas de otras disciplinas y llevar una idea desde la conversación hasta un producto que alguien pueda usar.',
      body:
        'Actualmente curso Ingeniería en Desarrollo y Gestión de Software en la UTCV, después de graduarme como TSU en Desarrollo de Software Multiplataforma. Mi experiencia mezcla desarrollo web, aplicaciones móviles, APIs, datos y despliegue.',
      skillsLabel: 'Herramientas de todos los días',
      interestsLabel: 'Y cuando cierro la laptop…',
      interests:
        'me pierdo en una galaxia muy, muy lejana, construyo mundos, cuido mi granja o pongo música para el camino.',
      portraitAlt: 'Martín Lara Olivares (tinnlaroli) sonriendo, con saco negro y camisa blanca',
      educationLabel: 'Formación',
      education: [
        { school: 'Universidad Tecnológica del Centro de Veracruz (UTCV)', degree: 'Ingeniería en Desarrollo y Gestión de Software', detail: 'Promedio 9.74', period: '2025 — 2027' },
        { school: 'Universidad Tecnológica del Centro de Veracruz (UTCV)', degree: 'TSU en Desarrollo de Software Multiplataforma', detail: 'Promedio 9.4', period: '2023 — 2025' },
        { school: 'CBTis No. 47 · Córdoba, Veracruz', degree: 'Técnico en Programación', period: '2023' },
      ],
      certsLabel: 'Certificaciones',
      certs: [
        'Scrum Fundamentals Certified (SFC) · SCRUMstudy',
        'Cisco CCNA: Introduction to Networks',
        'Cisco CCNA: Switching, Routing and Wireless Essentials',
        'Cisco: Introduction to IoT',
        'Introduction to GitHub · Microsoft',
        'Introduction to SQL · DataCamp',
      ],
      languagesLabel: 'También me comunico en',
      languages: [
        { name: 'Español', level: 'nativo' },
        { name: 'English', level: 'C2' },
        { name: 'Français', level: 'B1' },
      ],
    },
    numbers: [
      { value: '9.74', count: 9.74, decimals: 2, label: 'promedio actual en Ingeniería' },
      { value: '2027', label: 'graduación esperada' },
      { value: '3', count: 3, label: 'proyectos presentados en ExpoCiencias' },
      { value: '3', count: 3, label: 'idiomas para colaborar' },
    ],
    journey: {
      eyebrow: 'Lo que me trajo hasta aquí',
      title: 'Aprender',
      accent: 'haciendo.',
      text: 'Una trayectoria que une producto, ingeniería y trabajo con comunidades.',
      items: [
        {
          period: '2026 — Hoy', current: true,
          title: 'Líder de desarrollo · WELLTUR',
          text: 'Coordinación de equipo multidisciplinario, modelos de recomendación y evaluación de datos turísticos.',
          tags: 'Python · Flutter · FastAPI · scikit-learn',
        },
        {
          period: '2025 — 2027',
          title: 'Ingeniería en Desarrollo y Gestión de Software · UTCV',
          text: 'Promedio de 9.74 · graduación esperada en abril de 2027.',
        },
        {
          period: '2025',
          title: 'Desarrollador web · MDSystems',
          text: 'En mi estadía de TSU automaticé el alta de tiendas en un ERP, pagos con Mercado Pago y aprovisionamiento de bases de datos MySQL multi-tenant.',
          tags: 'PHP · MySQL · Mercado Pago · Ubuntu VPS',
        },
        {
          period: '2023 — 2025',
          title: 'TSU en Desarrollo de Software Multiplataforma · UTCV',
          text: 'Graduado con promedio de 9.4. Scrum Fundamentals Certified y certificaciones Cisco CCNA e IoT.',
        },
      ],
      now: 'Actual',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Mi bandeja está',
      accent: 'siempre abierta.',
      text: 'Prácticas, proyectos, colaboraciones o una buena idea: escríbeme y te respondo en español, inglés o francés.',
      email: 'Escríbeme',
      copy: 'Copiar correo',
      copied: 'Correo copiado al portapapeles',
      elsewhere: 'También me encuentras en',
    },
    footer: {
      made: 'Hecho con curiosidad y mucho café',
      top: 'Volver arriba',
    },
    notFound: {
      title: 'Página no encontrada',
      text: 'Esta ruta no existe, pero las buenas ideas siempre encuentran el camino.',
      cta: 'Volver al inicio',
    },
  },
  en: {
    meta: {
      title: 'Martín Lara Olivares (tinnlaroli) · Software Developer in Veracruz, MX',
      description:
        'Portfolio of Martín Lara Olivares (tinnlaroli), software developer from Córdoba, Veracruz, Mexico. WELLTUR and SMARTUR projects, UTCV education, blog and CV.',
      ogAlt: 'Martín Lara Olivares — Software developer',
      jobTitle: 'Software developer',
    },
    a11y: {
      skip: 'Skip to content',
      home: 'Martín Lara, home',
      nav: 'Main navigation',
      language: 'Language',
      switchTo: 'View in Spanish',
      themeDark: 'Switch to dark theme',
      themeLight: 'Switch to light theme',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      close: 'Close',
      newTab: '(opens in a new tab)',
      enlarge: 'Enlarge image',
    },
    nav: [
      { href: '#projects', label: 'Projects' },
      { href: '#about', label: 'About' },
      { href: '#journey', label: 'Journey' },
      { href: '#contact', label: 'Contact' },
    ],
    ids: { projects: 'projects', field: 'along-the-way', about: 'about', journey: 'journey', contact: 'contact' },
    hero: {
      status: 'Open to collaborate',
      location: 'Córdoba, Veracruz · MX',
      titleA: 'Code that',
      titleB: 'leaves a mark',
      titleC: 'on people, communities and industries.',
      lede:
        "I'm Martín Lara, a software developer and Software Development & Management Engineering student. I turn real challenges into useful digital products, especially when technology can help local communities.",
      primary: 'Explore projects',
      secondary: "Let's talk",
      focus: ['Technical leadership', 'Product', 'Data'],
      noteTop: 'Built with intention',
      portraitAlt: 'Portrait of Martín Lara Olivares',
      scroll: 'Scroll to explore',
    },
    stackLabel: 'Tools I work with',
    intro: {
      eyebrow: 'One idea guides my work',
      statement: "It's not only about making it work. It's about making it matter to someone.",
      aside: 'Purposeful code, built together.',
    },
    projects: {
      eyebrow: 'Selected work',
      title: 'Ideas now',
      accent: 'in motion.',
      text: 'Cross-functional projects where product, software and data meet local needs.',
      roleLabel: 'Role',
      teamLabel: 'Team',
      stackLabel: 'Stack',
      featured: 'Featured project',
      items: [
        {
          id: 'welltur',
          name: 'WELLTUR',
          year: '2026',
          category: 'Tourism + wellness',
          label: 'Featured project',
          lead: 'Wellness recommendations designed for real people and local destinations.',
          description:
            'I led a platform that recommends wellness experiences through a mobile app and a custom recommendation engine. I coordinated an IT and Tourism team, designed the data pipeline and built models connecting preferences, stress and places.',
          role: 'Development lead',
          team: 'IT + Tourism',
          stats: [
            { value: '137', count: 137, label: 'surveys analyzed' },
            { value: '1,121', count: 1121, label: 'businesses catalogued' },
            { value: '80%', count: 80, label: 'top-5 accuracy' },
          ],
          tags: ['Python', 'pandas', 'scikit-learn', 'Flutter', 'FastAPI'],
          link: { href: 'https://github.com/tinnlaroli', label: 'Explore the project' },
          award: 'International accreditation to MILSET Brazil 2027 · National ExpoCiencias',
        },
        {
          id: 'smartur',
          name: 'SMARTUR',
          year: '2025',
          category: 'Smart tourism',
          label: 'Digital platform',
          lead: "Technology to discover the best of Veracruz's Altas Montañas.",
          description:
            'I led development with an IT and Tourism team: from the API and management dashboard to the mobile app and hybrid recommender. I set up the infrastructure so services could work together and scale.',
          role: 'Development lead',
          team: 'IT + Tourism',
          stats: [
            { value: '6', count: 6, label: 'services deployed' },
            { value: '3', count: 3, label: 'connected products' },
            { value: '2025', label: 'National ExpoCiencias' },
          ],
          tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Flutter'],
          link: { href: 'https://github.com/tinnlaroli/SMARTUR', label: 'View the GitHub repository' },
          award: 'Accredited to National ExpoCiencias 2025',
        },
        {
          id: 'kalev',
          name: 'KALEV',
          year: '2024',
          category: 'EdTech',
          label: 'Early products',
          lead: 'Primary-school learning transformed into an interactive experience.',
          description:
            'I built an educational app for primary-school students using Android and Angular. The project qualified for the 2024 State ExpoCiencias and introduced me to designing products around the people who use them.',
          role: 'Developer',
          team: 'Academic project',
          tags: ['Android', 'Angular', 'TypeScript', 'Education'],
          link: { href: 'https://github.com/tinnlaroli/KALEV', label: 'View project on GitHub' },
          award: 'Accredited to State ExpoCiencias 2024',
        },
      ] as Project[],
      art: {
        smartur: { meta: 'Altas Montañas · Veracruz', tagline: 'Tourism with local intelligence', logoAlt: 'SMARTUR logo' },
        kalev: { meta: 'Technology for learning', tagline: 'Learning by doing' },
        welltur: { resultsAlt: 'WELLTUR results and evaluation visualization', archAlt: 'WELLTUR technical architecture diagram' },
      },
    },
    field: {
      eyebrow: 'Along the way',
      title: 'Ideas that leave',
      accent: 'the lab.',
      text: 'Projects, lessons, and people who have been part of the journey.',
      items: [
        { caption: 'WELLTUR · State ExpoCiencias 2026', alt: 'Martín and his team presenting WELLTUR at the 2026 State ExpoCiencias' },
        { caption: 'National ExpoCiencias · 2026', alt: 'Martín holding his 2026 National ExpoCiencias accreditation' },
        { caption: 'Sharing what I learn · GitHub', alt: 'Martín giving a presentation about GitHub' },
      ],
    },
    about: {
      eyebrow: 'The person behind the code',
      title: 'Curiosity, collaboration and',
      accent: 'a drive to build.',
      cta: 'Connect on LinkedIn',
      lead:
        "I'm from Córdoba, Veracruz. I enjoy learning with people across disciplines and taking an idea from conversation to a product someone can actually use.",
      body:
        "I'm studying Software Development and Management Engineering at UTCV, after graduating as a Higher Technician in Multiplatform Software Development. My experience spans web development, mobile apps, APIs, data and deployment.",
      skillsLabel: 'Everyday tools',
      interestsLabel: 'When I close the laptop…',
      interests: 'I get lost in a galaxy far, far away, build worlds, tend my farm, or put on some music for the ride.',
      portraitAlt: 'Martín Lara Olivares (tinnlaroli) smiling, wearing a black blazer and white shirt',
      educationLabel: 'Education',
      education: [
        { school: 'Universidad Tecnológica del Centro de Veracruz (UTCV)', degree: 'B.Eng. in Software Development and Management', detail: '9.74 GPA (out of 10)', period: '2025 — 2027' },
        { school: 'Universidad Tecnológica del Centro de Veracruz (UTCV)', degree: 'Higher Technician in Multiplatform Software Development', detail: '9.4 GPA (out of 10)', period: '2023 — 2025' },
        { school: 'CBTis No. 47 · Córdoba, Veracruz', degree: 'Programming Technician', period: '2023' },
      ],
      certsLabel: 'Certifications',
      certs: [
        'Scrum Fundamentals Certified (SFC) · SCRUMstudy',
        'Cisco CCNA: Introduction to Networks',
        'Cisco CCNA: Switching, Routing and Wireless Essentials',
        'Cisco: Introduction to IoT',
        'Introduction to GitHub · Microsoft',
        'Introduction to SQL · DataCamp',
      ],
      languagesLabel: 'I also communicate in',
      languages: [
        { name: 'Español', level: 'native' },
        { name: 'English', level: 'C2' },
        { name: 'Français', level: 'B1' },
      ],
    },
    numbers: [
      { value: '9.74', count: 9.74, decimals: 2, label: 'current engineering GPA (out of 10)' },
      { value: '2027', label: 'expected graduation' },
      { value: '3', count: 3, label: 'projects presented at ExpoCiencias' },
      { value: '3', count: 3, label: 'languages to collaborate in' },
    ],
    journey: {
      eyebrow: 'How I got here',
      title: 'Learning by',
      accent: 'building.',
      text: 'A path connecting product, engineering and community work.',
      items: [
        {
          period: '2026 — Now', current: true,
          title: 'Development lead · WELLTUR',
          text: 'Cross-functional team leadership, recommendation models and tourism data analysis.',
          tags: 'Python · Flutter · FastAPI · scikit-learn',
        },
        {
          period: '2025 — 2027',
          title: 'Software Development & Management Engineering · UTCV',
          text: '9.74 GPA · expected to graduate in April 2027.',
        },
        {
          period: '2025',
          title: 'Web developer · MDSystems',
          text: 'During my technical internship I automated ERP store onboarding, Mercado Pago payments and provisioning for multi-tenant MySQL databases.',
          tags: 'PHP · MySQL · Mercado Pago · Ubuntu VPS',
        },
        {
          period: '2023 — 2025',
          title: 'Higher Technician in Multiplatform Software · UTCV',
          text: 'Graduated with a 9.4 GPA. Scrum Fundamentals Certified, Cisco CCNA and IoT certificates.',
        },
      ],
      now: 'Current',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'My inbox is',
      accent: 'always open.',
      text: 'Internships, projects, collaborations or just a good idea: write to me and I will reply in Spanish, English or French.',
      email: 'Email me',
      copy: 'Copy email',
      copied: 'Email copied to clipboard',
      elsewhere: 'You can also find me on',
    },
    footer: {
      made: 'Made with curiosity and plenty of coffee',
      top: 'Back to top',
    },
    notFound: {
      title: 'Page not found',
      text: "This route doesn't exist, but good ideas always find their way.",
      cta: 'Back to home',
    },
  },
};

export type Dict = (typeof content)[Lang];
export { shared };
