export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];

export const site = {
  url: 'https://tinnlaroli.dev',
  name: 'Martín Lara Olivares',
  handle: 'tinnlaroli',
  email: 'martinlaraolivares@gmail.com',
  /** WhatsApp (mismo número que el CV público). */
  whatsapp: { number: '522711730136', display: '+52 271 173 0136' },
  /**
   * Analítica sin cookies con GoatCounter. Pon aquí tu código (lo que va antes de
   * .goatcounter.com, p. ej. 'tinnlaroli') para activarla; vacío = desactivada.
   */
  analytics: { goatcounter: 'tinnlaroli' },
  /** CV público (sin datos sensibles). Reemplaza el archivo en public/cv/ para actualizarlo. */
  cv: '/cv/Martin_Lara_Olivares_CV.pdf',
  socials: {
    github: 'https://github.com/tinnlaroli',
    linkedin: 'https://www.linkedin.com/in/martinlaraolivares',
    instagram: 'https://www.instagram.com/tinnlaroli',
    facebook: 'https://www.facebook.com/tinnlaroli',
    credly: 'https://www.credly.com/users/martin-lara-olivares',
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

export type ProjectId = 'welltur' | 'smartur' | 'mivaro' | 'cotar' | 'mdsystems' | 'kalev';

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
  link?: { href: string; label: string };
  download?: { href: string; label: string };
  docs?: { href: string; label: string };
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
            'WELLTUR es el módulo de bienestar de SMARTUR. Con un cuestionario corto (qué buscas, cómo te has sentido y dónde), filtra los negocios de la plataforma y te sugiere experiencias wellness locales, explicando por qué. Lideré al equipo de TI y Turismo, diseñé el flujo de datos y desarrollé los modelos que conectan preferencias, estrés y lugares.',
          role: 'Líder de desarrollo',
          team: 'TI + Turismo',
          stats: [
            { value: '137', count: 137, label: 'encuestas analizadas' },
            { value: '1,121', count: 1121, label: 'negocios en el catálogo' },
            { value: '80%', count: 80, label: 'precisión en top 5' },
          ],
          tags: ['Python', 'pandas', 'scikit-learn', 'Flutter', 'FastAPI'],
          link: { href: 'https://github.com/tinnlaroli/SMARTUR', label: 'Ver el código (monorepo SMARTUR)' },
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
            'SMARTUR es la plataforma base: los prestadores turísticos se dan de alta, se evalúa y certifica la calidad de sus servicios, y los turistas los descubren, contactan y arman rutas desde la app. Lideré el desarrollo con un equipo de TI y Turismo, desde la API y el panel de gestión hasta la app móvil y el recomendador híbrido, y configuré la infraestructura para que todo funcionara junto. Sobre ella vive WELLTUR, el módulo de bienestar.',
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
          id: 'mivaro',
          name: 'MiVaro',
          year: '2026',
          category: 'Finanzas personales',
          label: 'Código abierto',
          lead: 'Tu banco te avisa. MiVaro lo anota, si tú dices que sí.',
          description:
            'MiVaro es una app de Android que convierte la notificación de tu banco en un gasto registrado, sin pedirte la contraseña del banco ni crear una cuenta. Lee el aviso dentro del teléfono, saca el monto y el comercio, propone una categoría y espera tu decisión. Nada se registra sin que lo apruebes. También junta tus tarjetas, tu efectivo y tus inversiones, te dice en qué se fue el mes y, si quieres, copia todo a tu propia hoja de Google. La idea viene de un proyecto anterior para mi familia y de unas cuentas llevadas en una hoja de cálculo. Es gratuita, de código abierto y cualquiera puede instalarla. Sigue en desarrollo: la detección con avisos reales de cada banco todavía está a prueba.',
          role: 'Diseño y desarrollo',
          team: 'Proyecto personal',
          stats: [
            { value: '147', count: 147, label: 'pruebas automáticas' },
            { value: '0', label: 'servidores, anuncios o cuentas de usuario' },
            { value: '99', count: 99, label: 'iconos para tus categorías' },
          ],
          tags: ['Flutter', 'Kotlin', 'Android', 'SQLite', 'Google Apps Script', 'GitHub Actions'],
          link: { href: 'https://github.com/tinnlaroli/mivaro', label: 'Ver el código en GitHub' },
          download: { href: 'https://github.com/tinnlaroli/mivaro/releases/latest', label: 'Descargar para Android' },
          docs: { href: 'https://github.com/tinnlaroli/mivaro/tree/main/docs/tecnica', label: 'Documentación técnica' },
        },
        {
          id: 'cotar',
          name: 'Cotar',
          year: '2026',
          category: 'Fotos de obra',
          label: 'App web',
          lead: 'Qué había antes, qué se hizo y cómo quedó.',
          description:
            'Cotar es una app web que guarda las fotos de una remodelación por etapas y las compara con un deslizador. Las fotos de una obra suelen acabar revueltas entre el carrete y los chats; aquí cada una queda en su etapa, con su momento y su fecha. La palomita de guardada aparece solo cuando el servidor comprobó que el archivo llegó a la nube. También lleva las compras de materiales, descarga la obra completa en un ZIP y crea enlaces de solo lectura que se pueden apagar. Se instala en el teléfono como app y tiene una guía de tres pasos, pensada para alguien de 60 años. Está en línea, pero el registro sigue cerrado: falta probarla a fondo en teléfonos reales.',
          role: 'Diseño y desarrollo',
          team: 'Proyecto personal',
          stats: [
            { value: '50', count: 50, label: 'pruebas automáticas' },
            { value: '30', count: 30, label: 'días para recuperar lo borrado' },
            { value: '0', label: 'contraseñas: se entra con un código' },
          ],
          tags: ['React', 'TypeScript', 'Fastify', 'PostgreSQL', 'Cloudinary', 'Tailwind CSS', 'PWA'],
          link: { href: 'https://github.com/tinnlaroli/cotar', label: 'Ver el código en GitHub' },
          docs: { href: 'https://github.com/tinnlaroli/cotar/blob/main/docs/02-arquitectura-y-api.md', label: 'Arquitectura y API' },
        },
        {
          id: 'mdsystems',
          name: 'MDSystems',
          year: '2025',
          category: 'Experiencia profesional',
          label: 'Estadía profesional',
          lead: 'Abrir una tienda en el ERP pasó de 30–40 horas de trabajo manual a menos de cinco minutos.',
          description:
            'En mi estadía de TSU trabajé como desarrollador web en MDSystems, sobre su ERP de punto de venta en PHP. Dar de alta una tienda nueva tomaba de 30 a 40 horas de trabajo manual y solo un par de personas sabían hacerlo. Primero corregí el inicio de sesión de usuarios con varias tiendas, que se quedaba atorado al elegir sucursal. Después automaticé el alta de principio a fin: el negocio elige un plan en la landing, se registra, acepta los términos y en ese momento el sistema le crea su propia base de datos MySQL con la tienda, el administrador y los datos fiscales listos para vender; prueba 15 días y después paga con Mercado Pago, que confirma el pago por webhook. Esa última parte la terminé ya como subcontratado, después de la estadía. Fue mi primer contacto con un producto real, con clientes reales esperando del otro lado.',
          role: 'Desarrollador web',
          team: 'MDSystems · Veracruz',
          stats: [
            { value: '30–40 h', label: 'que tomaba dar de alta una tienda a mano' },
            { value: '4', count: 4, label: 'planes de suscripción' },
            { value: '15', count: 15, label: 'días de prueba gratis' },
          ],
          tags: ['PHP', 'MySQL', 'Mercado Pago', 'Multi-tenant', 'AJAX'],
        },
        {
          id: 'kalev',
          name: 'KALEV',
          year: '2024',
          category: 'EdTech',
          label: 'Primeros productos',
          lead: 'Enseñar según cómo aprende cada estudiante, para que menos abandonen la escuela.',
          description:
            'KALEV identifica el estilo de aprendizaje de cada estudiante con el modelo VARK y ayuda a sus docentes a adaptar las actividades. Tenía una app Android con juegos educativos, un panel web en Angular para crear grupos, asignar actividades y generar reportes, y una API en Node.js con PostgreSQL. Lo construí en equipo con María José Bazán Águila, Fernanda Pacheco Banda y Aarón Ochoa Ramírez. Fue acreditado a ExpoCiencias Estatal 2024 y me acercó al diseño de productos centrados en sus usuarios.',
          role: 'Desarrollador',
          team: 'Proyecto académico',
          stats: [
            { value: '4', count: 4, label: 'estilos de aprendizaje VARK' },
            { value: '100+', label: 'endpoints documentados' },
            { value: '4', count: 4, label: 'roles con permisos' },
          ],
          tags: ['Android', 'Angular', 'TypeScript', 'Node.js', 'PostgreSQL'],
          link: { href: 'https://github.com/tinnlaroli/KALEV', label: 'Ver proyecto en GitHub' },
          award: 'Acreditado a ExpoCiencias Estatal 2024',
        },
      ] as Project[],
      moreTitle: 'Más en mi GitHub',
      more: [
        { name: 'Plato Sano', href: 'https://dietabetes.vercel.app', repo: 'https://github.com/tinnlaroli/dietabetes', live: 'Abrir app', text: 'PWA para bajar la hemoglobina glucosilada: armas tu plato por puntos de carbohidratos y te avisa si te pasas. Funciona sin conexión.', tags: ['Angular', 'TypeScript', 'PWA'] },
        { name: 'Rutas', repo: 'https://github.com/tinnlaroli/rutas-san-jose-de-abajo', text: 'App Android para registrar a qué hora pasa el autobús en mi parada y predecir el siguiente con un margen de confianza. Todo local, con SQLite.', tags: ['Flutter', 'SQLite', 'Android'] },
        { name: 'Refaccionaria Fortino', repo: 'https://github.com/tinnlaroli/Refaccionaria-fortino', text: 'Punto de venta e inventario para una refaccionaria que sigue cobrando aunque se caiga el internet: la PWA guarda todo en el navegador y sincroniza con la API cuando vuelve la conexión. En desarrollo.', tags: ['React', 'PWA', 'Node.js', 'PostgreSQL', 'Docker'] },
      ],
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
      text: 'Lo que pasa cuando una idea sale de la pantalla y se encuentra con personas reales.',
      story: [
        'Detrás de cada proyecto hay noches de código, encuestas aplicadas una por una y equipos que creyeron en algo que todavía no existía. Estas fotos guardan los momentos en que todo ese trabajo por fin se vio desde afuera.',
        'Presentar frente a jueces, explicarle un modelo a alguien que nunca ha programado o ver a una persona usar por primera vez algo que construimos: ahí es donde recuerdo para qué escribo código.',
      ],
      items: [
        { caption: 'WELLTUR · ExpoCiencias Estatal 2026', story: 'Llegamos con un cartel, una app y muchos nervios. Salimos con la certeza de que WELLTUR tenía algo que contar y con ganas de llevarlo más lejos.', alt: 'Martín y su equipo presentan WELLTUR en ExpoCiencias Estatal 2026' },
        { caption: 'ExpoCiencias Nacional · 2026', story: 'En Monterrey, entre proyectos de todo el país, recibimos la acreditación internacional a MILSET Brasil 2027. Una idea nacida en Veracruz demostró que puede llegar mucho más lejos.', alt: 'Martín con su acreditación de ExpoCiencias Nacional 2026' },
        { caption: 'Compartiendo lo que aprendo · GitHub', story: 'Lo que aprendo, lo comparto. Las herramientas que me abrieron puertas también pueden abrírselas a alguien más, y explicarlas es mi forma de devolver lo que recibí.', alt: 'Martín impartiendo una presentación sobre GitHub' },
        { caption: '7º Congreso Multidisciplinario · Staff de TI', story: 'Lideré al equipo de staff de TI en una mesa de diálogo: llevamos el control digital de cada respuesta para formar un expediente completo. Ahí aprendí que coordinar personas también es parte de hacer tecnología.', alt: 'Martín con el equipo de staff de TI en el 7º Congreso Multidisciplinario' },
        { caption: 'Hackathon UTCV · 2024', story: 'Ideas, café y código contra el reloj. Mi paso por el hackathon de la UTCV me enseñó que un buen equipo vale más que el plan perfecto.', alt: 'Martín y su equipo llegando al hackathon de la UTCV en 2024' },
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
      credly: 'Ver todas mis insignias en Credly',
      certs: [
        { short: 'Scrum Fundamentals', issuer: 'SCRUMstudy', full: 'Scrum Fundamentals Certified (SFC) · SCRUMstudy', mark: 'SFC' },
        { short: 'CCNA · Intro to Networks', issuer: 'Cisco', full: 'Cisco CCNA: Introduction to Networks', icon: 'Cisco' },
        { short: 'CCNA · Switching & Routing', issuer: 'Cisco', full: 'Cisco CCNA: Switching, Routing and Wireless Essentials', icon: 'Cisco' },
        { short: 'Intro to IoT', issuer: 'Cisco', full: 'Cisco: Introduction to IoT', icon: 'Cisco' },
        { short: 'Intro to GitHub', issuer: 'Microsoft', full: 'Introduction to GitHub · Microsoft', icon: 'GitHub' },
        { short: 'Intro to SQL', issuer: 'DataCamp', full: 'Introduction to SQL · DataCamp', icon: 'DataCamp' },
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
            'WELLTUR is the wellness module of SMARTUR. With a short questionnaire (what you are looking for, how you have been feeling and where), it filters the platform\'s businesses and suggests local wellness experiences, explaining why. I led the IT and Tourism team, designed the data pipeline and built the models connecting preferences, stress and places.',
          role: 'Development lead',
          team: 'IT + Tourism',
          stats: [
            { value: '137', count: 137, label: 'surveys analyzed' },
            { value: '1,121', count: 1121, label: 'businesses catalogued' },
            { value: '80%', count: 80, label: 'top-5 accuracy' },
          ],
          tags: ['Python', 'pandas', 'scikit-learn', 'Flutter', 'FastAPI'],
          link: { href: 'https://github.com/tinnlaroli/SMARTUR', label: 'View the code (SMARTUR monorepo)' },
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
            'SMARTUR is the base platform: tourism businesses sign up, the quality of their services is evaluated and certified, and tourists discover them, get in touch and plan routes from the app. I led development with an IT and Tourism team, from the API and management dashboard to the mobile app and hybrid recommender, and set up the infrastructure so everything worked together. WELLTUR, the wellness module, lives on top of it.',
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
          id: 'mivaro',
          name: 'MiVaro',
          year: '2026',
          category: 'Personal finance',
          label: 'Open source',
          lead: 'Your bank notifies you. MiVaro writes it down, if you say yes.',
          description:
            'MiVaro is an Android app that turns your bank’s notification into a logged expense, without asking for your bank password or creating an account. It reads the notification on the phone, pulls out the amount and the merchant, suggests a category and waits for your call. Nothing is saved until you approve it. It also gathers your cards, cash and investments, shows where the month went and, if you want, copies everything to your own Google Sheet. The idea comes from an earlier project for my family and from accounts kept in a spreadsheet. It is free, open source and anyone can install it. It is still in development: detection with real notifications from each bank is still being tested.',
          role: 'Design and development',
          team: 'Personal project',
          stats: [
            { value: '147', count: 147, label: 'automated tests' },
            { value: '0', label: 'servers, ads or user accounts' },
            { value: '99', count: 99, label: 'icons for your categories' },
          ],
          tags: ['Flutter', 'Kotlin', 'Android', 'SQLite', 'Google Apps Script', 'GitHub Actions'],
          link: { href: 'https://github.com/tinnlaroli/mivaro', label: 'View the code on GitHub' },
          download: { href: 'https://github.com/tinnlaroli/mivaro/releases/latest', label: 'Download for Android' },
          docs: { href: 'https://github.com/tinnlaroli/mivaro/tree/main/docs/tecnica', label: 'Technical docs (Spanish)' },
        },
        {
          id: 'cotar',
          name: 'Cotar',
          year: '2026',
          category: 'Building-work photos',
          label: 'Web app',
          lead: 'What was there, what was done and how it turned out.',
          description:
            'Cotar is a web app that keeps the photos of a renovation by stage and compares them with a slider. Photos of building work usually end up scattered between the camera roll and chats; here each one sits in its stage, with its moment and its date. The saved checkmark appears only once the server has verified that the file reached the cloud. It also tracks material purchases, downloads the whole project as a ZIP and creates read-only links you can switch off. It installs on the phone like an app and has a three-step guide, designed for someone aged 60. It is live, but sign-up is still closed: it needs thorough testing on real phones.',
          role: 'Design and development',
          team: 'Personal project',
          stats: [
            { value: '50', count: 50, label: 'automated tests' },
            { value: '30', count: 30, label: 'days to recover deleted items' },
            { value: '0', label: 'passwords: you sign in with a code' },
          ],
          tags: ['React', 'TypeScript', 'Fastify', 'PostgreSQL', 'Cloudinary', 'Tailwind CSS', 'PWA'],
          link: { href: 'https://github.com/tinnlaroli/cotar', label: 'View the code on GitHub' },
          docs: { href: 'https://github.com/tinnlaroli/cotar/blob/main/docs/02-arquitectura-y-api.md', label: 'Architecture and API (Spanish)' },
        },
        {
          id: 'mdsystems',
          name: 'MDSystems',
          year: '2025',
          category: 'Professional experience',
          label: 'Internship',
          lead: 'Opening a store in the ERP went from 30–40 hours of manual work to under five minutes.',
          description:
            'During my TSU internship I worked as a web developer at MDSystems, on their PHP point-of-sale ERP. Onboarding a new store took 30 to 40 hours of manual work and only a couple of people knew how. First I fixed sign-in for users with several stores, which got stuck when choosing a branch. Then I automated onboarding end to end: the business picks a plan on the landing page, signs up, accepts the terms and right then the system creates its own MySQL database with the store, the admin user and the tax settings ready to sell; it tries it for 15 days and then pays with Mercado Pago, which confirms the payment through a webhook. I finished that last part as a contractor, after the internship. It was my first time building for a real product, with real customers waiting on the other side.',
          role: 'Web developer',
          team: 'MDSystems · Veracruz',
          stats: [
            { value: '30–40 h', label: 'it took to onboard a store by hand' },
            { value: '4', count: 4, label: 'subscription plans' },
            { value: '15', count: 15, label: 'day free trial' },
          ],
          tags: ['PHP', 'MySQL', 'Mercado Pago', 'Multi-tenant', 'AJAX'],
        },
        {
          id: 'kalev',
          name: 'KALEV',
          year: '2024',
          category: 'EdTech',
          label: 'Early products',
          lead: 'Teaching the way each student learns, so fewer drop out.',
          description:
            'KALEV identifies each student\'s learning style with the VARK model and helps their teachers adapt activities. It had an Android app with educational games, an Angular web dashboard to create groups, assign activities and generate reports, and a Node.js API with PostgreSQL. I built it as a team with María José Bazán Águila, Fernanda Pacheco Banda and Aarón Ochoa Ramírez. It qualified for the 2024 State ExpoCiencias and introduced me to designing products around the people who use them.',
          role: 'Developer',
          team: 'Academic project',
          stats: [
            { value: '4', count: 4, label: 'VARK learning styles' },
            { value: '100+', label: 'documented endpoints' },
            { value: '4', count: 4, label: 'roles with permissions' },
          ],
          tags: ['Android', 'Angular', 'TypeScript', 'Node.js', 'PostgreSQL'],
          link: { href: 'https://github.com/tinnlaroli/KALEV', label: 'View project on GitHub' },
          award: 'Accredited to State ExpoCiencias 2024',
        },
      ] as Project[],
      moreTitle: 'More on my GitHub',
      more: [
        { name: 'Plato Sano', href: 'https://dietabetes.vercel.app', repo: 'https://github.com/tinnlaroli/dietabetes', live: 'Open app', text: 'A PWA to lower glycated hemoglobin: build your plate with carb points and it warns you when you go over. Works offline.', tags: ['Angular', 'TypeScript', 'PWA'] },
        { name: 'Rutas', repo: 'https://github.com/tinnlaroli/rutas-san-jose-de-abajo', text: 'An Android app that logs when the bus passes my stop and predicts the next one with a confidence margin. Fully local, with SQLite.', tags: ['Flutter', 'SQLite', 'Android'] },
        { name: 'Refaccionaria Fortino', repo: 'https://github.com/tinnlaroli/Refaccionaria-fortino', text: 'Point of sale and inventory for an auto parts store that keeps selling even when the internet drops: the PWA stores everything in the browser and syncs with the API once the connection is back. In progress.', tags: ['React', 'PWA', 'Node.js', 'PostgreSQL', 'Docker'] },
      ],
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
      text: 'What happens when an idea leaves the screen and meets real people.',
      story: [
        'Behind every project there are late nights of code, surveys collected one by one and teams who believed in something that did not exist yet. These photos hold the moments when all that work was finally seen from the outside.',
        'Presenting to judges, explaining a model to someone who has never coded, or watching a person use something we built for the first time: that is where I remember why I write code.',
      ],
      items: [
        { caption: 'WELLTUR · State ExpoCiencias 2026', story: 'We showed up with a poster, an app and plenty of nerves. We left knowing WELLTUR had a story worth telling, and eager to take it further.', alt: 'Martín and his team presenting WELLTUR at the 2026 State ExpoCiencias' },
        { caption: 'National ExpoCiencias · 2026', story: 'In Monterrey, among projects from all over the country, we earned international accreditation to MILSET Brazil 2027. An idea born in Veracruz proved it can travel much further.', alt: 'Martín holding his 2026 National ExpoCiencias accreditation' },
        { caption: 'Sharing what I learn · GitHub', story: 'What I learn, I share. The tools that opened doors for me can open them for someone else, and teaching them is my way of giving back.', alt: 'Martín giving a presentation about GitHub' },
        { caption: '7th Multidisciplinary Congress · IT staff', story: 'I led the IT staff team at a dialogue panel: we kept digital track of every response to build a complete record. It taught me that coordinating people is part of building technology too.', alt: 'Martín with the IT staff team at the 7th Multidisciplinary Congress' },
        { caption: 'UTCV Hackathon · 2024', story: 'Ideas, coffee and code against the clock. The UTCV hackathon taught me that a good team is worth more than the perfect plan.', alt: 'Martín and his team arriving at the 2024 UTCV hackathon' },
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
      credly: 'See all my badges on Credly',
      certs: [
        { short: 'Scrum Fundamentals', issuer: 'SCRUMstudy', full: 'Scrum Fundamentals Certified (SFC) · SCRUMstudy', mark: 'SFC' },
        { short: 'CCNA · Intro to Networks', issuer: 'Cisco', full: 'Cisco CCNA: Introduction to Networks', icon: 'Cisco' },
        { short: 'CCNA · Switching & Routing', issuer: 'Cisco', full: 'Cisco CCNA: Switching, Routing and Wireless Essentials', icon: 'Cisco' },
        { short: 'Intro to IoT', issuer: 'Cisco', full: 'Cisco: Introduction to IoT', icon: 'Cisco' },
        { short: 'Intro to GitHub', issuer: 'Microsoft', full: 'Introduction to GitHub · Microsoft', icon: 'GitHub' },
        { short: 'Intro to SQL', issuer: 'DataCamp', full: 'Introduction to SQL · DataCamp', icon: 'DataCamp' },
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
          text: 'Cross-functional team leadership, recommendation models and data analysis.',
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
