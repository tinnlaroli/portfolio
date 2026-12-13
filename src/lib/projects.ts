import type { ImageMetadata } from 'astro';
import expoEstatal from '../assets/images/welltur-expociencias-estatal-2026.jpeg';
import expoNacional from '../assets/images/expociencias-nacional-2026.jpeg';
import wellturResults from '../assets/images/welltur-results.png';
import wellturData from '../assets/images/welltur-data.png';
import wellturArch from '../assets/images/welltur-architecture.png';
import wellturApp from '../assets/images/welltur-app.png';
import smarturLogo from '../assets/images/smartur-logo.png';
import kalevGame from '../assets/images/kalev-game.png';
import kalevLogo from '../assets/images/kalev-logo.png';
import { content, type Lang, type ProjectId } from '../i18n/content';

/** Rutas de las páginas de proyecto por idioma. */
export const projectPaths: Record<Lang, string> = { es: '/proyectos/', en: '/en/projects/' };
export const projectUrl = (lang: Lang, id: ProjectId) => `${projectPaths[lang]}${id}/`;
export const projectIds: ProjectId[] = ['welltur', 'smartur', 'mdsystems', 'kalev'];

type Shot = { src: ImageMetadata; caption: Record<Lang, string>; alt: Record<Lang, string>; fit?: 'contain' };

/**
 * Galería de cada proyecto. Para añadir fotos: guárdalas en src/assets/images/,
 * impórtalas arriba y agrégalas a la lista del proyecto.
 */
export const gallery: Record<ProjectId, Shot[]> = {
  welltur: [
    {
      src: expoEstatal,
      caption: { es: 'Presentación en ExpoCiencias Estatal 2026', en: 'Presenting at State ExpoCiencias 2026' },
      alt: { es: 'Martín y su equipo junto al cartel de WELLTUR en ExpoCiencias Estatal 2026', en: 'Martín and his team next to the WELLTUR poster at State ExpoCiencias 2026' },
    },
    {
      src: expoNacional,
      caption: { es: 'ExpoCiencias Nacional 2026 · Monterrey', en: 'National ExpoCiencias 2026 · Monterrey' },
      alt: { es: 'El equipo de WELLTUR con su acreditación en ExpoCiencias Nacional 2026', en: 'The WELLTUR team holding their National ExpoCiencias 2026 accreditation' },
    },
    {
      src: wellturApp,
      fit: 'contain',
      caption: { es: 'La app: recomendaciones personalizadas por ciudad', en: 'The app: personalized recommendations by city' },
      alt: { es: 'Pantalla principal de la app WELLTUR con recomendaciones de lugares en Xalapa', en: 'WELLTUR app home screen with place recommendations in Xalapa' },
    },
    {
      src: wellturArch,
      fit: 'contain',
      caption: { es: 'Arquitectura: app, panel, API, motor de IA y datos', en: 'Architecture: app, dashboard, API, AI engine and data' },
      alt: { es: 'Diagrama de la arquitectura técnica de WELLTUR', en: 'WELLTUR technical architecture diagram' },
    },
    {
      src: wellturData,
      fit: 'contain',
      caption: { es: 'Análisis de la encuesta a turistas', en: 'Tourist survey analysis' },
      alt: { es: 'Gráficas del análisis de datos de la encuesta de WELLTUR', en: 'Charts from the WELLTUR survey data analysis' },
    },
    {
      src: wellturResults,
      fit: 'contain',
      caption: { es: 'Resultados y evaluación del recomendador', en: 'Recommender results and evaluation' },
      alt: { es: 'Panel de resultados y evaluación de WELLTUR', en: 'WELLTUR results and evaluation board' },
    },
  ],
  smartur: [
    {
      src: smarturLogo,
      fit: 'contain',
      caption: { es: 'Identidad de SMARTUR', en: 'SMARTUR identity' },
      alt: { es: 'Logotipo de SMARTUR', en: 'SMARTUR logo' },
    },
  ],
  mdsystems: [],
  kalev: [
    {
      src: kalevGame,
      fit: 'contain',
      caption: { es: 'Actividad dentro de la app', en: 'An activity inside the app' },
      alt: { es: 'Captura de una actividad de la app KALEV', en: 'Screenshot of an activity in the KALEV app' },
    },
    {
      src: kalevLogo,
      fit: 'contain',
      caption: { es: 'Identidad de KALEV', en: 'KALEV identity' },
      alt: { es: 'Logotipo de KALEV', en: 'KALEV logo' },
    },
  ],
};

/** Logros concretos de cada proyecto (del CV). */
export const highlights: Record<Lang, Record<ProjectId, string[]>> = {
  es: {
    welltur: [
      'Lideré un sistema que recomienda experiencias de bienestar a partir de cuestionarios en una app Flutter.',
      'Diseñé el proceso ETL en Python (pandas): una encuesta de 137 participantes y un catálogo de 1,121 lugares.',
      'Desarrollé modelos de recomendación (scikit-learn y un modelo bayesiano) servidos por una API.',
      'Logramos en ExpoCiencias Nacional 2026 (Monterrey) la acreditación internacional a MILSET Brasil 2027.',
    ],
    smartur: [
      'Lideré una plataforma de recomendación turística para prestadores locales de las Altas Montañas, Veracruz.',
      'Desarrollé la API REST (Express, PostgreSQL, JWT), el panel de gestión (React + TypeScript) y la app (Flutter).',
      'Colaboré en el motor de recomendación híbrido (Python/FastAPI): filtrado colaborativo, TF-IDF y ML.',
      'Desplegué 6 servicios con Docker y Nginx en un VPS, con CI/CD en GitHub Actions.',
      'El proyecto fue acreditado a ExpoCiencias Nacional 2025.',
    ],
    mdsystems: [
      'Automaticé 3 etapas del alta de tiendas en un ERP: registro, pagos con Mercado Pago y aprovisionamiento.',
      'Implementé el aprovisionamiento de una base de datos MySQL por tienda en una arquitectura multi-tenant.',
      'Configuré un periodo de prueba de 15 días y colaboré en el despliegue del módulo en un VPS Ubuntu.',
    ],
    kalev: [
      'Desarrollé una app educativa para niñas y niños de primaria con Android y Angular.',
      'Convertimos contenidos escolares en actividades interactivas pensadas para distintos estilos de aprendizaje.',
      'El proyecto fue acreditado a ExpoCiencias Estatal 2024.',
    ],
  },
  en: {
    welltur: [
      'Led a system that recommends wellness experiences from questionnaires in a Flutter app.',
      'Designed the Python (pandas) ETL process: a 137-participant survey and a catalog of 1,121 places.',
      'Built recommendation models (scikit-learn and a Bayesian model) served through an API.',
      'Earned international accreditation to MILSET Brazil 2027 at National ExpoCiencias 2026 (Monterrey).',
    ],
    smartur: [
      'Led a tourism recommendation platform for local businesses in the Altas Montañas region of Veracruz.',
      'Built the REST API (Express, PostgreSQL, JWT), the admin dashboard (React + TypeScript) and the app (Flutter).',
      'Collaborated on the hybrid recommendation engine (Python/FastAPI): collaborative filtering, TF-IDF and ML.',
      'Deployed 6 services with Docker and Nginx on a VPS, with CI/CD on GitHub Actions.',
      'The project was accredited to National ExpoCiencias 2025.',
    ],
    mdsystems: [
      'Automated 3 stages of store onboarding in an ERP: sign-up, Mercado Pago payments and provisioning.',
      'Implemented provisioning of a dedicated MySQL database per store in a multi-tenant architecture.',
      'Set up a 15-day free trial and helped deploy the module on an Ubuntu VPS.',
    ],
    kalev: [
      'Built an educational app for elementary school children with Android and Angular.',
      'Turned school content into interactive activities designed for different learning styles.',
      'The project was accredited to State ExpoCiencias 2024.',
    ],
  },
};

export const getProject = (lang: Lang, id: ProjectId) => content[lang].projects.items.find((p) => p.id === id)!;
