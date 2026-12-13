import type { ProjectItem } from '../utils/validation';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#enfoque', label: 'Enfoque' },
  { href: '#contacto', label: 'Contacto' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Arquitectura y espacios culturales',
    description:
      'Proyectamos pabellones, galerías y espacios expositivos concebidos desde la luz natural, la proporción y la permanencia material.',
    deliverable: 'Anteproyecto, dirección de obra y detalle constructivo',
  },
  {
    number: '02.',
    title: 'Identidad institucional y señalética',
    description:
      'Sistemas gráficos sobrios que ordenan el recorrido físico del visitante y articulan la presencia pública de museos y fundaciones.',
    deliverable: 'Sistema tipográfico, señalética espacial y manual de uso',
  },
  {
    number: '03.',
    title: 'Publicaciones y monografías impresas',
    description:
      'Diseño editorial, retículas suizas y supervisión en imprenta para catálogos de exposición, memorias anuales y libros de arquitectura.',
    deliverable: 'Dirección de arte, maquetación y control de preimpresión',
  },
  {
    number: '04.',
    title: 'Páginas web estáticas de autor',
    description:
      'Sitios informativos rápidos, accesibles y duraderos en HTML estático para estudios, instituciones y archivos sin mantenimiento complejo.',
    deliverable: 'Arquitectura editorial, maquetación semántica y despliegue',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pabellon-norte',
    title: 'Pabellón Rambla Sur',
    category: 'Arquitectura',
    year: '2026',
    location: 'Montevideo',
    summary:
      'Volumen de hormigón visto y vidrio estructural asentado frente al Río de la Plata para exposiciones temporales y archivo costero.',
    outcome: '1.420 m² proyectados con iluminación natural pasiva',
    priceEstimate: 'Desde USD 18.500',
    timeline: '12–16 semanas',
    subjectOption: 'Arquitectura y espacio expositivo',
    pricingBreakdown: [
      { label: 'Levantamiento, concepto espacial y modelo 3D', amount: 'USD 5.800' },
      { label: 'Proyecto de ejecución y carpintería acústica', amount: 'USD 8.600' },
      { label: 'Dirección técnica y puesta en marcha', amount: 'USD 4.100' },
    ],
    interiorHighlights: [
      'Lucernario cenital corrido sobre losa de hormigón visto',
      'Banco central de roble macizo y peana expositiva',
      'Carpintería de acero pavonado hacia la lámina de agua',
    ],
    image: '/src/assets/images/hero_architecture_pavilion_1797066262026.jpg',
    imageAlt: 'Vista exterior del Pabellón Rambla Sur junto al estanque reflectante',
  },
  {
    id: 'fundacion-caliza',
    title: 'Fundación Piedra Mora',
    category: 'Identidad',
    year: '2025',
    location: 'Ciudad Vieja',
    summary:
      'Reordenación espacial de salas expositivas y sistema de orientación grabado directamente en piedra caliza apomazada.',
    outcome: '+38 % en visitas autónomas sin asistencia en sala',
    priceEstimate: 'Desde USD 11.400',
    timeline: '8–10 semanas',
    subjectOption: 'Identidad y señalética',
    pricingBreakdown: [
      { label: 'Auditoría de recorridos y arquitectura gráfica', amount: 'USD 3.400' },
      { label: 'Sistema de señalética e hitos en piedra caliza', amount: 'USD 5.300' },
      { label: 'Página web estática y guía de sala accesible', amount: 'USD 2.700' },
    ],
    interiorHighlights: [
      'Muros portantes de piedra con iluminación rasante de lucernario',
      'Tótem de orientación en piedra y bancada continua',
      'Obra gráfica enmarcada con acero mate de 25 mm',
    ],
    image: '/src/assets/images/project_museo_gallery_1797066260924.jpg',
    imageAlt: 'Interior luminoso de la galería de Fundación Piedra Mora en Ciudad Vieja',
  },
  {
    id: 'monografia-formas',
    title: 'Formas Estructurales',
    category: 'Editorial',
    year: '2025',
    location: 'Punta del Este',
    summary:
      'Monografía bilingüe de 240 páginas encuadernada en lino crudo que documenta doce obras públicas de la última década.',
    outcome: '2.500 ejemplares distribuidos en 14 librerías especializadas',
    priceEstimate: 'Desde USD 5.900',
    timeline: '4–6 semanas',
    subjectOption: 'Publicación o catálogo',
    pricingBreakdown: [
      { label: 'Dirección de arte y retícula suiza de 240 páginas', amount: 'USD 2.400' },
      { label: 'Preimpresión, pruebas de color y encuadernación', amount: 'USD 2.200' },
      { label: 'Versión web estática indexada para buscadores', amount: 'USD 1.300' },
    ],
    interiorHighlights: [
      'Sala de lectura con mesa de trabajo en roble europeo',
      'Atril expositivo con edición abierta en papel de algodón',
      'Estantería de archivo modular y luminaria de bronce',
    ],
    image: '/src/assets/images/project_editorial_monograph_1797066261697.jpg',
    imageAlt: 'Libro monográfico abierto sobre mesa de piedra gris mostrando planos y retícula',
  },
];

export const STUDIO_METRICS = [
  { value: '14 años', label: 'Práctica continua desde 2012' },
  { value: '42 obras', label: 'Espacios y publicaciones entregadas' },
  { value: '100 %', label: 'Webs estáticas sin rastreadores' },
  { value: '48 h', label: 'Respuesta directa a consultas' },
] as const;

export const TESTIMONIAL = {
  quote:
    'Pasamos de tener un archivo disperso en tres portales lentos a una sola página estática clara y un sistema de señalética coherente. Las consultas de instituciones crecieron sin añadir complejidad técnica.',
  author: 'Beatriz Mendoza',
  role: 'Directora de Programas Públicos',
  organization: 'Fundación Piedra Mora, Montevideo',
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Por qué elegir una página web estática en lugar de una aplicación tradicional?',
    answer:
      'Una página web estática ofrece carga inmediata, mínima superficie de ataque, ausencia de bases de datos expuestas y costes reducidos de mantenimiento para estudios, instituciones y catálogos.',
  },
  {
    question: '¿Cuál es la inversión orientativa para un proyecto editorial o web estática?',
    answer:
      'Los encargos editoriales y sitios estáticos parten desde USD 5.900, las identidades con señalética desde USD 11.400 y los proyectos arquitectónicos culturales desde USD 18.500.',
  },
  {
    question: '¿Dónde se ubica Estudio Valenza y qué ámbito geográfico cubre?',
    answer:
      'El estudio tiene su sede en Peatonal Sarandí 456, Ciudad Vieja, Montevideo, y desarrolla proyectos presenciales y remotos en todo Uruguay y Latinoamérica.',
  },
];

export const STUDIO_DETAILS = {
  address: 'Peatonal Sarandí 456, 11000 Montevideo, Uruguay',
  email: 'hola@estudiovalenza.uy',
  phone: '+598 2915 4820',
  hours: 'Lunes a viernes, 09:30 – 18:30 (UYT)',
} as const;
