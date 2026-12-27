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
import mdsArquitectura from '../assets/images/mdsystems-arquitectura.png';
import mdsPlanes from '../assets/images/mdsystems-planes.png';
import mdsRegistro from '../assets/images/mdsystems-registro.png';
import mdsPrueba from '../assets/images/mdsystems-prueba.png';
import mdsPagos from '../assets/images/mdsystems-pagos.png';
import kalevEstilos from '../assets/images/kalev-estilos.png';
import kalevPanel from '../assets/images/kalev-panel.png';
import kalevAlumnos from '../assets/images/kalev-alumnos.png';
import smarturPanel from '../assets/images/smartur-panel.png';
import smarturPoi from '../assets/images/smartur-poi.png';
import smarturModelo from '../assets/images/smartur-modelo.png';
import smarturApp from '../assets/images/smartur-app-explora.png';
import wellturIntro from '../assets/images/welltur-app-intro.png';
import wellturObjetivos from '../assets/images/welltur-app-objetivos.png';
import wellturResultados from '../assets/images/welltur-app-resultados.png';
import mivaroRecorrido from '../assets/images/mivaro-recorrido.png';
import mivaroCartera from '../assets/images/mivaro-cartera.png';
import mivaroMes from '../assets/images/mivaro-mes.png';
import mivaroPropia from '../assets/images/mivaro-propia.png';
import mivaroContexto from '../assets/images/mivaro-contexto.png';
import cotarRecorrido from '../assets/images/cotar-recorrido.png';
import cotarRespaldo from '../assets/images/cotar-respaldo.png';
import cotarCompartir from '../assets/images/cotar-compartir.png';
import cotarSencilla from '../assets/images/cotar-sencilla.png';
import cotarVerificacion from '../assets/images/cotar-verificacion.png';
import { content, type Lang, type ProjectId } from '../i18n/content';

/** Rutas de las páginas de proyecto por idioma. */
export const projectPaths: Record<Lang, string> = { es: '/proyectos/', en: '/en/projects/' };
export const projectUrl = (lang: Lang, id: ProjectId) => `${projectPaths[lang]}${id}/`;
export const projectIds: ProjectId[] = ['welltur', 'smartur', 'mivaro', 'cotar', 'mdsystems', 'kalev'];

type Shot = { src: ImageMetadata; caption: Record<Lang, string>; alt: Record<Lang, string>; fit?: 'contain'; invert?: boolean };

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
      src: wellturIntro,
      fit: 'contain',
      caption: { es: 'Un solo cuestionario de cinco pasos; la PSS-10 es opcional', en: 'One five-step questionnaire; the PSS-10 is optional' },
      alt: { es: 'Pantalla de inicio del cuestionario de bienestar de WELLTUR', en: 'WELLTUR wellbeing questionnaire start screen' },
    },
    {
      src: wellturObjetivos,
      fit: 'contain',
      caption: { es: 'Lo que buscas pesa más que el estrés', en: 'What you are looking for weighs more than stress' },
      alt: { es: 'Paso 2 del cuestionario: qué buscas en este viaje, con tres opciones elegidas en orden', en: 'Questionnaire step 2: what you want from the trip, with three ranked choices' },
    },
    {
      src: wellturResultados,
      fit: 'contain',
      caption: { es: 'Cada lugar explica por qué te lo sugerimos', en: 'Every place explains why it was suggested' },
      alt: { es: 'Resultados de WELLTUR con lugares de Córdoba, Veracruz y el motivo de cada sugerencia', en: 'WELLTUR results with places in Córdoba, Veracruz and the reason for each suggestion' },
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
      invert: true,
      caption: { es: 'Arquitectura: app, panel, API, motor de IA y datos', en: 'Architecture: app, dashboard, API, AI engine and data' },
      alt: { es: 'Diagrama de la arquitectura técnica de WELLTUR', en: 'WELLTUR technical architecture diagram' },
    },
    {
      src: wellturData,
      fit: 'contain',
      invert: true,
      caption: { es: 'Análisis de la encuesta a turistas', en: 'Tourist survey analysis' },
      alt: { es: 'Gráficas del análisis de datos de la encuesta de WELLTUR', en: 'Charts from the WELLTUR survey data analysis' },
    },
    {
      src: wellturResults,
      fit: 'contain',
      invert: true,
      caption: { es: 'Resultados y evaluación del recomendador', en: 'Recommender results and evaluation' },
      alt: { es: 'Panel de resultados y evaluación de WELLTUR', en: 'WELLTUR results and evaluation board' },
    },
  ],
  smartur: [
    {
      src: smarturPanel,
      fit: 'contain',
      caption: { es: 'Panel de administración: calidad, actividad y cobertura del destino', en: 'Admin dashboard: quality, activity and destination coverage' },
      alt: { es: 'Panel de inicio de SMARTUR con indicadores de calidad, actividad, usuarios y servicios', en: 'SMARTUR home dashboard with quality, activity, user and service indicators' },
    },
    {
      src: smarturApp,
      fit: 'contain',
      caption: { es: 'La app: recomendaciones y acceso a WELLTUR', en: 'The app: recommendations and the way into WELLTUR' },
      alt: { es: 'Pantalla Explora de la app SMARTUR con recomendaciones y la tarjeta de WELLTUR', en: 'SMARTUR app Explore screen with recommendations and the WELLTUR card' },
    },
    {
      src: smarturPoi,
      fit: 'contain',
      caption: { es: '1,260 puntos de interés; los de bienestar llevan sello WellTur', en: '1,260 points of interest; wellness ones carry a WellTur badge' },
      alt: { es: 'Tabla de puntos de interés en el panel de SMARTUR con la etiqueta WellTur', en: 'Points of interest table in the SMARTUR dashboard with the WellTur label' },
    },
    {
      src: smarturModelo,
      fit: 'contain',
      caption: { es: 'Observabilidad del modelo: algoritmos comparados y el que está en producción', en: 'Model observability: compared algorithms and the one in production' },
      alt: { es: 'Pantalla de observabilidad del motor de recomendación con métricas RMSE y MAE por algoritmo', en: 'Recommender observability screen with RMSE and MAE metrics per algorithm' },
    },
    {
      src: smarturLogo,
      fit: 'contain',
      caption: { es: 'Identidad de SMARTUR', en: 'SMARTUR identity' },
      alt: { es: 'Logotipo de SMARTUR', en: 'SMARTUR logo' },
    },
  ],
  mivaro: [
    {
      src: mivaroRecorrido,
      fit: 'contain',
      caption: { es: 'Inicio con un gasto por aprobar, anotar, movimientos y el mes en modo oscuro', en: 'Home with an expense to approve, quick entry, transactions and the month in dark mode' },
      alt: { es: 'Cuatro pantallas de MiVaro: inicio, anotar un gasto, lista de movimientos y resumen del mes en modo oscuro', en: 'Four MiVaro screens: home, adding an expense, transaction list and monthly summary in dark mode' },
    },
    {
      src: mivaroCartera,
      fit: 'contain',
      caption: { es: 'Cartera: tarjetas, efectivo e inversiones', en: 'Wallet: cards, cash and investments' },
      alt: { es: 'Tres pantallas de la cartera: tarjetas apiladas, valor de las inversiones y gráfica anual de una acción', en: 'Three wallet screens: stacked cards, investment value and a one-year stock chart' },
    },
    {
      src: mivaroMes,
      fit: 'contain',
      caption: { es: 'En qué se fue el mes, con límites por categoría', en: 'Where the month went, with limits per category' },
      alt: { es: 'Resumen del mes con barras, mosaico de gastos y detalle de una categoría', en: 'Monthly summary with bars, an expense treemap and the detail of one category' },
    },
    {
      src: mivaroPropia,
      fit: 'contain',
      caption: { es: 'Categorías propias, diseños de tarjeta y ajustes', en: 'Custom categories, card designs and settings' },
      alt: { es: 'Pantallas de categorías y grupos, diseño de una tarjeta y ajustes en modo oscuro', en: 'Categories and groups, card design and settings screens' },
    },
    {
      src: mivaroContexto,
      fit: 'contain',
      invert: true,
      caption: { es: 'Con qué habla la app: no hay un servidor de MiVaro en medio', en: 'What the app talks to: there is no MiVaro server in between' },
      alt: { es: 'Diagrama de contexto: los bancos envían notificaciones a MiVaro, que se conecta con la hoja de Google opcional, CoinGecko, DataBursatil y GitHub Releases', en: 'Context diagram: banks send notifications to MiVaro, which connects to the optional Google Sheet, CoinGecko, DataBursatil and GitHub Releases' },
    },
  ],
  cotar: [
    {
      src: cotarRecorrido,
      fit: 'contain',
      caption: { es: 'Tus obras, una etapa, el comparador y lo que ve un invitado', en: 'Your projects, one stage, the comparison and what a guest sees' },
      alt: { es: 'Cuatro pantallas de Cotar: inicio, etapa Fachada, comparador de antes y después, y vista pública', en: 'Four Cotar screens: home, the Facade stage, the before and after comparison, and the public view' },
    },
    {
      src: cotarRespaldo,
      fit: 'contain',
      caption: { es: 'De elegir la foto al ✓: la fecha dice de dónde salió', en: 'From picking the photo to the checkmark: the date says where it came from' },
      alt: { es: 'Pantallas para agregar una foto, el aviso de foto guardada y el visor con la fecha de la cámara', en: 'Screens for adding a photo, the saved notice and the viewer with the camera date' },
    },
    {
      src: cotarCompartir,
      fit: 'contain',
      caption: { es: 'Compartir avisa qué se verá y qué queda oculto', en: 'Sharing tells you what will be visible and what stays hidden' },
      alt: { es: 'Pantallas de la obra, el panel para compartir y el enlace visto por un invitado', en: 'Project screen, share panel and the link as a guest sees it' },
    },
    {
      src: cotarSencilla,
      fit: 'contain',
      caption: { es: 'Una pregunta por pantalla y ayuda con pasos', en: 'One question per screen, and step-by-step help' },
      alt: { es: 'Primer paso de la guía inicial y panel de ayuda ilustrada', en: 'First step of the initial guide and the illustrated help panel' },
    },
    {
      src: cotarVerificacion,
      fit: 'contain',
      invert: true,
      caption: { es: 'El camino de una foto hasta que se puede dar por guardada', en: 'A photo’s path until it can be called saved' },
      alt: { es: 'Diagrama de secuencia: el teléfono pide firma a la API, sube a Cloudinary, y la API comprueba el archivo antes de mostrar el visto bueno', en: 'Sequence diagram: the phone gets a signature from the API, uploads to Cloudinary, and the API verifies the file before showing the checkmark' },
    },
  ],
  mdsystems: [
    {
      src: mdsPrueba,
      fit: 'contain',
      caption: { es: 'Una tienda recién creada, en su periodo de prueba de 15 días', en: 'A freshly created store during its 15-day trial' },
      alt: { es: 'Dashboard del punto de venta con el aviso naranja del modo prueba y el tiempo restante', en: 'Point-of-sale dashboard with the orange trial-mode banner and time left' },
    },
    {
      src: mdsPlanes,
      fit: 'contain',
      caption: { es: 'Planes básico y premium, mensual o anual', en: 'Basic and premium plans, monthly or yearly' },
      alt: { es: 'Tarjetas de los planes de suscripción en la landing de MDSystems', en: 'Subscription plan cards on the MDSystems landing page' },
    },
    {
      src: mdsRegistro,
      fit: 'contain',
      caption: { es: 'Registro con validación en vivo: correos y alias repetidos se detectan sin recargar', en: 'Sign-up with live validation: duplicate emails and aliases are caught without reloading' },
      alt: { es: 'Formulario de registro de tienda con el plan Básico Anual y mensajes de validación', en: 'Store sign-up form with the Basic Yearly plan and validation messages' },
    },
    {
      src: mdsPagos,
      fit: 'contain',
      caption: { es: 'Los tres resultados del pago: fallido, en proceso y aprobado', en: 'The three payment outcomes: failed, pending and approved' },
      alt: { es: 'Tres pantallas de estado del pago con Mercado Pago', en: 'Three Mercado Pago payment status screens' },
    },
    {
      src: mdsArquitectura,
      fit: 'contain',
      invert: true,
      caption: { es: 'Arquitectura multi-inquilino: una base principal y una base por cliente', en: 'Multi-tenant architecture: one main database and one per customer' },
      alt: { es: 'Diagrama: los clientes entran por el dominio de la tienda; el registro, pago y términos van a la base principal y los scripts de automatización crean la base de cada cliente', en: 'Diagram: customers enter through the store domain; sign-up, payment and terms go to the main database and automation scripts create each customer database' },
    },
  ],
  kalev: [
    {
      src: kalevPanel,
      fit: 'contain',
      caption: { es: 'Panel docente en Angular, corriendo en local con datos de prueba', en: 'Angular teacher panel, running locally with test data' },
      alt: { es: 'Dashboard de KALEV con accesos a grupos, alumnos, actividades y reportes', en: 'KALEV dashboard with shortcuts to groups, students, activities and reports' },
    },
    {
      src: kalevAlumnos,
      fit: 'contain',
      caption: { es: 'Lista de alumnos servida por la API de Node y PostgreSQL (nombres ficticios)', en: 'Student list served by the Node and PostgreSQL API (made-up names)' },
      alt: { es: 'Tabla de estudiantes con nombre, correo, grupo y botón para ver perfil', en: 'Student table with name, email, group and a view-profile button' },
    },
    {
      src: kalevEstilos,
      fit: 'contain',
      caption: { es: 'Los cuatro estilos de aprendizaje del modelo VARK', en: 'The four learning styles of the VARK model' },
      alt: { es: 'Sección del sitio de KALEV con los estilos kinestésico, lector-escritor, visual y auditivo', en: 'KALEV site section with kinesthetic, read-write, visual and auditory styles' },
    },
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

/** Video de demostración grabado de la app real (en public/media). */
export type Demo = { video: string; poster: string; title: Record<Lang, string>; caption: Record<Lang, string> };
export const demos: Partial<Record<ProjectId, Demo>> = {
  mivaro: {
    video: '/media/mivaro-demo.mp4',
    poster: '/media/mivaro-demo.jpg',
    title: { es: 'Del aviso del banco al resumen del mes', en: 'From the bank alert to the monthly summary' },
    caption: {
      es: 'Las pantallas reales de la app, versión 0.3.7, con datos inventados. Registra un gasto detectado, anota otro a mano, elimina uno deslizándolo, recorre las tarjetas y las inversiones, y termina viendo en qué se fue el mes. La detección aparece simulada: aquí no hay un banco conectado.',
      en: 'The app’s real screens, version 0.3.7, with made-up data. It approves a detected expense, adds another by hand, swipes one away, goes through cards and investments, and ends on where the month went. Detection is simulated: there is no bank connected here.',
    },
  },
  cotar: {
    video: '/media/cotar-demo.mp4',
    poster: '/media/cotar-demo.jpg',
    title: { es: 'De la foto suelta a la obra ordenada', en: 'From a loose photo to an organized project' },
    caption: {
      es: 'Las pantallas reales de la app con una obra inventada; las fotos son ilustraciones. Agrega la foto final, espera a que se compruebe, compara el antes y el después, y comparte la obra con un enlace. Se grabó en local, con una nube simulada, y va un poco acelerado.',
      en: 'The app’s real screens with a made-up project; the photos are illustrations. It adds the final photo, waits for it to be verified, compares before and after, and shares the project with a link. Recorded locally with a simulated cloud, and slightly sped up.',
    },
  },
  welltur: {
    video: '/media/welltur-demo.mp4',
    poster: '/media/welltur-demo.jpg',
    title: { es: 'El recorrido completo, en un minuto', en: 'The full flow, in one minute' },
    caption: {
      es: 'Grabado de la app real (compilación web de Flutter) conectada a la API y la base de datos de SMARTUR en local. Entra como invitado, responde la PSS-10, elige qué busca y dónde, y recibe lugares de Córdoba con el motivo de cada uno.',
      en: 'Recorded from the real app (Flutter web build) connected to the SMARTUR API and database running locally. It signs in as a guest, answers the PSS-10, picks what it wants and where, and gets places in Córdoba with the reason for each.',
    },
  },
};

type Decision = { title: string; why: string };
/** Decisiones técnicas y su porqué. */
export const decisions: Record<Lang, Partial<Record<ProjectId, Decision[]>>> = {
  es: {
    welltur: [
      { title: 'Un módulo dentro de SMARTUR, no otra app', why: 'SMARTUR ya tenía las cuentas, el catálogo, la API y la app. WELLTUR solo agrega el cuestionario y un ranking de bienestar encima, así que cada mejora de la plataforma le llega gratis y no hay dos sistemas que mantener.' },
      { title: 'La PSS-10 es opcional y se contesta una vez', why: 'Es una escala validada de estrés percibido (con licencia), no un diagnóstico. Obligarla haría que la gente abandonara; por eso se puede omitir, se guarda solo con consentimiento y no se vuelve a pedir.' },
      { title: 'Lo que eliges pesa más que el estrés', why: 'En la encuesta (137 personas) y en el estudio COVIDiSTRESS (6,224 mexicanos), a más estrés se prefiere descansar y convivir. Es una tendencia, no una regla: el estrés solo reordena lo que la persona ya pidió.' },
      { title: 'Un modelo bayesiano jerárquico', why: 'Con 137 respuestas, estimar por separado el efecto del estrés en 8 tipos de experiencia dejaba varios efectos ruidosos que había que descartar. Al compartir una distribución común, los efectos débiles se encogen en lugar de perderse. Lo comparamos contra la popularidad con validación cruzada por persona (nDCG@3 y log-loss).' },
      { title: 'El catálogo sale del DENUE del INEGI', why: 'Es la fuente oficial de negocios: filtramos los 57 municipios de las Altas Montañas por código SCIAN y marcamos MiPyMEs. Las etiquetas de bienestar se proponen por reglas y la app las muestra como "por verificar", sin fingir una precisión que no tienen.' },
      { title: 'Cada sugerencia explica su porqué', why: 'Una recomendación de bienestar sin explicación genera desconfianza. Cada tarjeta dice qué preferencia cumple y de dónde viene el dato.' },
    ],
    mivaro: [
      { title: 'Leer el aviso, no entrar al banco', why: 'Conectarse a un banco suele implicar pedir la contraseña o pasar por un tercero. El teléfono ya recibe el dato en una notificación, así que MiVaro la lee ahí mismo y solo si viene de una app que elegiste.' },
      { title: 'Nada se registra sin tu aprobación', why: 'El texto de un aviso puede engañar: un retiro, un pase entre cuentas propias o un cobro repetido parecen gastos. La app propone y advierte; la persona registra, edita o ignora.' },
      { title: 'Kotlin decide y Flutter pinta', why: 'Los avisos llegan con la app cerrada, cuando Flutter no está corriendo. Por eso la detección, la base de datos y la sincronización viven en Kotlin, y las pantallas solo piden datos y mandan acciones.' },
      { title: 'Primero el teléfono; la hoja es opcional', why: 'Todo se guarda primero en SQLite y las pantallas nunca esperan a la red. Los cambios se quedan en una bandeja de salida con un id único, así que reintentar no duplica movimientos en la hoja de Google.' },
      { title: 'El dinero en centavos enteros', why: 'Guardar pesos con decimales acumula errores de redondeo. Cada monto es un entero con su moneda, y sumar dos monedas distintas falla de inmediato en lugar de dar un total falso.' },
      { title: 'Desconfiar del permiso', why: 'Android puede cortar la lectura de avisos aunque el permiso siga dado. La app comprueba la conexión, no solo el permiso; avisa si se cayó, intenta reconectarse y repasa lo que sigue en la barra.' },
    ],
    cotar: [
      { title: 'El ✓ sale hasta comprobarlo', why: 'Quien ve "guardada" puede borrar la foto de su teléfono. Por eso el teléfono sube el archivo directo a la nube, pero es la API quien pregunta si existe y si su formato y tamaño coinciden. Hasta entonces dice "Comprobando que llegó bien".' },
      { title: 'Reintentar no duplica', why: 'En una obra la señal se corta. Cada foto conserva su intento: al reintentar, primero se pregunta si ya había llegado, y confirmar dos veces devuelve la misma foto.' },
      { title: 'El aislamiento vive en la base', why: 'Cada consulta corre con la identidad de la persona y PostgreSQL filtra las filas (Row-Level Security). Si la API tuviera un error, la base seguiría negando las obras ajenas.' },
      { title: 'El enlace público no puede leer tablas', why: 'Usa un rol aparte que solo ejecuta funciones hechas para compartir. No entrega notas, compras, ubicación ni fotos privadas, y al apagarlo deja de responder.' },
      { title: 'El original no se expone', why: 'Una foto puede traer las coordenadas de una casa. Las vistas salen sin metadatos y con una firma que cubre su tamaño, así que cambiar la dirección no lleva al original.' },
      { title: 'Un código, no un enlace mágico', why: 'En iPhone, el enlace del correo abre Safari y la sesión no llega a la app instalada. Un código de seis dígitos funciona igual en todos lados y no deja contraseñas que guardar.' },
    ],
    mdsystems: [
      { title: 'Una base de datos por tienda', why: 'Los datos de cada negocio quedan separados: una consulta mal hecha o un error en una tienda no toca a las demás, y respaldar o dar de baja a un cliente es mover una sola base. La base principal solo guarda quién es cada cliente y a qué base conectarse.' },
      { title: 'Un usuario de MySQL propio por tienda', why: 'El script de alta genera un usuario con contraseña aleatoria y permisos solo sobre su base, para que una credencial filtrada no abra las tiendas de otros. El hosting compartido no deja crear bases ni usuarios desde PHP, así que el script quedó listo para el VPS al que se planeaba migrar.' },
      { title: 'Esqueleto limpio y datos por defecto en código', why: 'El archivo base de la estructura quedó sin datos para que soporte lo mantenga fácil. Lo que cambia por cliente (caja, impuestos, unidades con clave SAT y moneda) se crea en el script de alta, así la tienda puede vender desde el primer día.' },
      { title: 'Probar primero, pagar después', why: 'La tienda se crea en cuanto el cliente acepta los términos y arranca con 15 días de prueba completos. El pago ocurre fuera, en Mercado Pago, que avisa por webhook: el sistema registra el pago y activa o renueva la suscripción sin revisión manual. Cada resultado (fallido, pendiente o aprobado) tiene su propia pantalla para que nunca se pierda el registro.' },
      { title: 'El periodo de prueba se lee de la base, no de la sesión', why: 'Las variables de sesión se perdían al cambiar de la base principal a la del cliente. Consultar la base cada vez hace que el aviso de prueba y el bloqueo por suscripción vencida sean siempre correctos.' },
      { title: 'Restringir por plan en la interfaz y en el servidor', why: 'El plan básico no puede crear más sucursales. Ocultar el botón no basta: cualquiera puede llamar la ruta a mano, así que el servidor vuelve a validar el plan antes de crear nada.' },
      { title: 'Entender antes de reescribir', why: 'Era código heredado y la base no tenía llaves foráneas. Antes de tocar el login comparé logs y peticiones entre usuarios con Xdebug hasta encontrar dónde se mezclaba la sesión, y moví esa lógica a un módulo aparte.' },
    ],
    smartur: [
      { title: 'Monorepo con Docker Compose y Nginx', why: 'Cinco servicios (API, panel, landing, motor de IA y base de datos) para un equipo pequeño. Un solo repositorio y un compose permiten levantar todo con un comando, igual en local que en el VPS, y Nginx reparte los subdominios.' },
      { title: 'El motor de IA nunca queda expuesto', why: 'La app y el panel solo hablan con la API, que valida el JWT y reenvía al modelo por la red interna. Así se controla quién lo usa y el modelo se puede cambiar sin publicar una versión nueva de la app.' },
      { title: 'PostgreSQL', why: 'Los datos son relacionales de verdad: empresas, servicios, certificaciones, evaluaciones, itinerarios y usuarios. Las llaves foráneas evitan datos huérfanos cuando un prestador se da de baja.' },
      { title: 'Recomendador híbrido', why: 'El filtrado colaborativo (Pearson + KNN) funciona cuando hay calificaciones, pero falla con turistas nuevos. Un Random Forest contextual usa su formulario de preferencias, y los filtros duros descartan lo que no cumple (por ejemplo, accesibilidad). Ambos puntajes se mezclan con un peso ajustable.' },
      { title: 'Rutas con colonia de hormigas y tiempos reales', why: 'El orden de las paradas se optimiza con tiempos de manejo de OSRM. Si no responde, se estima con un factor de carretera de montaña en lugar de tratar la sierra como una ciudad plana.' },
      { title: 'Flutter, también en web', why: 'Un solo código para Android y una demo web que se abre desde un QR en la feria, sin instalar nada, junto con un acceso de invitado para no pedir registro.' },
    ],
    kalev: [
      { title: 'El modelo VARK como base', why: 'Cuatro estilos (visual, auditivo, lector-escritor y kinestésico) que un docente entiende en minutos y que se traducen directo en tipos de actividad.' },
      { title: 'Angular para el panel docente', why: 'Módulos para grupos, estudiantes, actividades y reportes, con guards por rol. La estructura de Angular nos ayudó a trabajar en equipo sin pisarnos.' },
      { title: 'API REST con JWT', why: 'Roles distintos (dirección, docentes, tutores y estudiantes) ven cosas distintas; el token lleva el rol y cada ruta lo valida.' },
      { title: 'Medir cada partida', why: 'Para saber si una estrategia funciona con un estilo hay que medirla. Cada juego registra puntaje, tiempo, intentos y porcentaje de avance, y eso alimenta los reportes del docente.' },
      { title: 'Recompensas dentro del juego', why: 'Los estudiantes ganan puntos y los canjean por objetos en una tienda dentro de la app. Es gamificación sencilla para que regresen a practicar.' },
      { title: 'Documentar la API con Swagger', why: 'Fueron más de cien endpoints repartidos entre varias personas. Con Swagger cada quien probaba y consultaba las rutas sin depender de otro.' },
    ],
  },
  en: {
    welltur: [
      { title: 'A module inside SMARTUR, not another app', why: 'SMARTUR already had the accounts, catalog, API and app. WELLTUR only adds the questionnaire and a wellness ranking on top, so every platform improvement reaches it for free and there are not two systems to maintain.' },
      { title: 'The PSS-10 is optional and answered once', why: 'It is a validated perceived-stress scale (licensed), not a diagnosis. Making it mandatory would make people quit, so it can be skipped, is stored only with consent and is never asked again.' },
      { title: 'What you choose weighs more than stress', why: 'In our survey (137 people) and the COVIDiSTRESS study (6,224 Mexicans), higher stress leans toward resting and socializing. It is a tendency, not a rule: stress only reorders what the person already asked for.' },
      { title: 'A hierarchical Bayesian model', why: 'With 137 answers, estimating the stress effect on 8 experience types separately left several noisy effects that had to be discarded. Sharing a common distribution shrinks weak effects instead of losing them. We compared it against popularity with per-person cross-validation (nDCG@3 and log-loss).' },
      { title: 'The catalog comes from INEGI\'s DENUE', why: 'It is the official business registry: we filtered the 57 Altas Montañas municipalities by SCIAN code and flagged micro and small businesses. Wellness labels are proposed by rules and the app shows them as "to be verified", without faking precision.' },
      { title: 'Every suggestion explains itself', why: 'A wellness recommendation without a reason breeds distrust. Each card says which preference it meets and where the data comes from.' },
    ],
    mivaro: [
      { title: 'Read the alert, not the bank', why: 'Connecting to a bank usually means asking for a password or going through a third party. The phone already gets the data in a notification, so MiVaro reads it right there, and only if it comes from an app you picked.' },
      { title: 'Nothing is saved without your approval', why: 'The text of an alert can mislead: a withdrawal, a transfer between your own accounts or a repeated charge all look like expenses. The app suggests and warns; the person approves, edits or ignores.' },
      { title: 'Kotlin decides, Flutter draws', why: 'Alerts arrive with the app closed, when Flutter is not running. That is why detection, the database and syncing live in Kotlin, while the screens only ask for data and send actions.' },
      { title: 'The phone comes first; the sheet is optional', why: 'Everything is saved to SQLite first and screens never wait for the network. Changes sit in an outbox with a unique id, so retrying does not duplicate transactions in the Google Sheet.' },
      { title: 'Money in whole cents', why: 'Storing money as decimals builds up rounding errors. Every amount is an integer with its currency, and adding two different currencies fails right away instead of giving a false total.' },
      { title: 'Do not trust the permission', why: 'Android can cut off notification access even while the permission is still granted. The app checks the connection, not just the permission; it warns you if it dropped, tries to reconnect and goes over what is still in the tray.' },
    ],
    cotar: [
      { title: 'The checkmark waits for proof', why: 'Someone who sees "saved" may delete the photo from their phone. So the phone uploads straight to the cloud, but the API is the one that asks whether the file exists and its format and size match. Until then it says it is still checking.' },
      { title: 'Retrying does not duplicate', why: 'Signal drops on a building site. Each photo keeps its attempt: a retry first asks whether it had already arrived, and confirming twice returns the same photo.' },
      { title: 'Isolation lives in the database', why: 'Every query runs as the signed-in person and PostgreSQL filters the rows (Row-Level Security). If the API had a bug, the database would still refuse other people’s projects.' },
      { title: 'The public link cannot read tables', why: 'It uses a separate role that can only run functions made for sharing. It never returns notes, purchases, location or private photos, and it stops responding once switched off.' },
      { title: 'The original is not exposed', why: 'A photo can carry the coordinates of a home. Views come without metadata and with a signature that covers their size, so editing the address does not lead to the original.' },
      { title: 'A code, not a magic link', why: 'On iPhone, the link in the email opens Safari and the session never reaches the installed app. A six-digit code works the same everywhere and leaves no passwords to store.' },
    ],
    mdsystems: [
      { title: 'One database per store', why: 'Each business keeps its data apart: a bad query or a bug in one store does not touch the others, and backing up or removing a customer means moving a single database. The main database only stores who each customer is and which database to connect to.' },
      { title: 'A dedicated MySQL user per store', why: 'The onboarding script creates a user with a random password and rights only on its own database, so a leaked credential cannot open anyone else\'s store. Shared hosting does not allow creating databases or users from PHP, so the script was left ready for the VPS the team planned to move to.' },
      { title: 'A clean skeleton and defaults in code', why: 'The base structure file has no data, so support can maintain it easily. What changes per customer (cash register, taxes, SAT unit codes and currency) is created by the onboarding script, so the store can sell from day one.' },
      { title: 'Try first, pay later', why: 'The store is created as soon as the customer accepts the terms and starts with a full 15-day trial. Payment happens elsewhere, on Mercado Pago, which reports back through a webhook: the system records the payment and activates or renews the subscription with no manual review. Each outcome (failed, pending or approved) has its own screen so the sign-up is never lost.' },
      { title: 'The trial is read from the database, not the session', why: 'Session variables were lost when switching from the main database to the customer one. Querying the database every time keeps the trial notice and the expired-subscription lock always correct.' },
      { title: 'Restrict by plan in the UI and on the server', why: 'The basic plan cannot create more branches. Hiding the button is not enough: anyone can call the route by hand, so the server checks the plan again before creating anything.' },
      { title: 'Understand before rewriting', why: 'It was legacy code and the database had no foreign keys. Before touching sign-in I compared logs and requests between users with Xdebug until I found where the session got mixed up, then moved that logic into its own module.' },
    ],
    smartur: [
      { title: 'A monorepo with Docker Compose and Nginx', why: 'Five services (API, dashboard, landing, AI engine and database) for a small team. One repository and one compose file bring everything up with a single command, the same locally and on the VPS, and Nginx routes the subdomains.' },
      { title: 'The AI engine is never exposed', why: 'The app and dashboard only talk to the API, which checks the JWT and forwards to the model over the internal network. That controls who uses it, and the model can change without shipping a new app version.' },
      { title: 'PostgreSQL', why: 'The data is truly relational: companies, services, certifications, evaluations, itineraries and users. Foreign keys prevent orphaned data when a business leaves.' },
      { title: 'A hybrid recommender', why: 'Collaborative filtering (Pearson + KNN) works once there are ratings but fails with new tourists. A contextual Random Forest uses their preference form, and hard filters drop what does not fit (accessibility, for example). Both scores are blended with a tunable weight.' },
      { title: 'Routes with ant colony optimization and real travel times', why: 'Stop order is optimized with OSRM driving times. If it does not respond, a mountain-road factor is used instead of treating the sierra like a flat city.' },
      { title: 'Flutter, on the web too', why: 'One codebase for Android and a web demo opened from a QR code at the fair, with nothing to install and a guest sign-in so nobody has to register.' },
    ],
    kalev: [
      { title: 'The VARK model as the foundation', why: 'Four styles (visual, auditory, read-write and kinesthetic) that a teacher understands in minutes and that map directly to activity types.' },
      { title: 'Angular for the teacher dashboard', why: 'Modules for groups, students, activities and reports, with role guards. Angular\'s structure helped us work as a team without stepping on each other.' },
      { title: 'A REST API with JWT', why: 'Different roles (principals, teachers, tutors and students) see different things; the token carries the role and every route checks it.' },
      { title: 'Measuring every game', why: 'To know whether a strategy works for a style you have to measure it. Each game logs score, time, attempts and progress, which feeds the teacher reports.' },
      { title: 'In-game rewards', why: 'Students earn points and trade them for items in an in-app store. Simple gamification so they come back to practice.' },
      { title: 'Documenting the API with Swagger', why: 'It had more than a hundred endpoints split among several people. With Swagger everyone could test and look up routes without depending on someone else.' },
    ],
  },
};

/** Logros concretos de cada proyecto (del CV). */
export const highlights: Record<Lang, Record<ProjectId, string[]>> = {
  es: {
    welltur: [
      'Lideré el módulo de bienestar de SMARTUR: un cuestionario de cinco pasos en la app Flutter que recomienda experiencias wellness locales.',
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
    mivaro: [
      'Diseñé la app completa: marca, modo claro y oscuro, gestos y pantallas en Flutter.',
      'Programé en Kotlin el detector que lee los avisos con la app cerrada y propone monto, comercio y categoría.',
      'Construí una base local con SQLite y SQLDelight, con sincronización opcional a una hoja de Google.',
      'Publiqué versiones instalables: GitHub Actions corre las pruebas, compila y firma, y la app avisa cuando hay una nueva.',
    ],
    cotar: [
      'Diseñé la app completa: marca, pantallas, animaciones y una guía para la primera vez.',
      'Construí la API con Fastify y Zod, con los mismos esquemas en el servidor y en la web.',
      'Protegí los datos con tres roles de PostgreSQL y reglas por fila, con pruebas que intentan leer obras ajenas.',
      'Ensayé la recuperación: base vacía y un original borrado de la nube, restaurado idéntico desde la segunda copia.',
      'La publiqué en Render y Neon: solo se despliega si pasan las pruebas en GitHub Actions.',
    ],
    mdsystems: [
      'Corregí el inicio de sesión de usuarios con varias tiendas: la sesión mezclaba la base principal con la del cliente y el sistema se atoraba al elegir sucursal.',
      'Automaticé el alta completa: registro con validación en vivo (AJAX), aceptación de términos, creación de la base y pago con Mercado Pago (planes básico y premium, mensual o anual).',
      'Cada tienda nueva recibe su base de datos MySQL, un usuario propio, su administrador, una caja, IVA 16 % y fronterizo 8 %, unidades con clave SAT y pesos mexicanos.',
      'Configuré 15 días de prueba, el bloqueo al vencer la suscripción y la restricción por plan, validada en la interfaz y en el servidor.',
      'Después de la estadía, como subcontratado, integré el webhook de Mercado Pago: cada pago queda registrado en la base y activa o renueva la suscripción sin revisión manual.',
      'Trabajé con Scrum: dailies, tablero en Trello y ramas de estadía, develop y main con pull requests revisados.',
    ],
    kalev: [
      'Desarrollé el panel web para docentes en Angular: grupos, estudiantes, actividades y reportes, con acceso por rol.',
      'Colaboré en la app Android con juegos educativos y en la API (Node.js + PostgreSQL) con JWT.',
      'Basamos las actividades en los cuatro estilos de aprendizaje del modelo VARK, con estrategias de enseñanza ligadas a cada estilo.',
      'Cada partida guarda puntaje, tiempo, intentos y progreso, y con eso el docente genera reportes en PDF.',
      'El proyecto fue acreditado a ExpoCiencias Estatal 2024.',
    ],
  },
  en: {
    welltur: [
      'Led SMARTUR\'s wellness module: a five-step questionnaire in the Flutter app that recommends local wellness experiences.',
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
    mivaro: [
      'Designed the whole app: brand, light and dark modes, gestures and screens in Flutter.',
      'Wrote the Kotlin detector that reads alerts with the app closed and suggests amount, merchant and category.',
      'Built a local SQLite and SQLDelight database with optional syncing to a Google Sheet.',
      'Shipped installable releases: GitHub Actions runs the tests, builds and signs, and the app tells you when there is a new one.',
    ],
    cotar: [
      'Designed the whole app: brand, screens, animations and a first-time guide.',
      'Built the API with Fastify and Zod, sharing the same schemas between server and web.',
      'Protected the data with three PostgreSQL roles and row-level rules, with tests that try to read other people’s projects.',
      'Rehearsed recovery: an empty database and an original deleted from the cloud, restored identically from the second copy.',
      'Shipped it on Render and Neon: it only deploys if the tests pass on GitHub Actions.',
    ],
    mdsystems: [
      'Fixed sign-in for users with several stores: the session mixed the main database with the customer one and the system got stuck choosing a branch.',
      'Automated the whole onboarding: sign-up with live (AJAX) validation, terms acceptance, database creation and Mercado Pago payment (basic and premium plans, monthly or yearly).',
      'Each new store gets its MySQL database, its own user, an admin, a cash register, 16 % VAT and 8 % border VAT, SAT unit codes and Mexican pesos.',
      'Set up the 15-day trial, the lock when a subscription expires and the per-plan restriction, checked in the UI and on the server.',
      'After the internship, as a contractor, I integrated the Mercado Pago webhook: every payment is recorded in the database and activates or renews the subscription with no manual review.',
      'Worked with Scrum: dailies, a Trello board and internship, develop and main branches with reviewed pull requests.',
    ],
    kalev: [
      'Built the Angular teacher dashboard: groups, students, activities and reports, with role-based access.',
      'Helped build the Android app with educational games and the API (Node.js + PostgreSQL) with JWT.',
      'Based the activities on the four learning styles of the VARK model, with teaching strategies tied to each style.',
      'Every game session stores score, time, attempts and progress, which teachers turn into PDF reports.',
      'The project was accredited to State ExpoCiencias 2024.',
    ],
  },
};

export const getProject = (lang: Lang, id: ProjectId) => content[lang].projects.items.find((p) => p.id === id)!;
