import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProjects, validateContactForm, type ProjectItem } from './validation';

const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: 'pabellon-norte',
    title: 'Pabellón Rambla Sur',
    category: 'Arquitectura',
    year: '2026',
    location: 'Montevideo',
    summary: 'Pabellón de hormigón visto y vidrio frente al Río de la Plata.',
    outcome: '1.420 m² proyectados con iluminación natural pasiva',
    priceEstimate: 'Desde USD 18.500',
    timeline: '12–16 semanas',
    subjectOption: 'Arquitectura y espacio expositivo',
    pricingBreakdown: [{ label: 'Concepto', amount: 'USD 18.500' }],
    interiorHighlights: ['Lucernario cenital'],
    image: '/sample-1.jpg',
    imageAlt: 'Pabellón Rambla Sur',
  },
  {
    id: 'fundacion-caliza',
    title: 'Fundación Piedra Mora',
    category: 'Identidad',
    year: '2025',
    location: 'Ciudad Vieja',
    summary: 'Señalética arquitectónica e identidad para centro cultural.',
    outcome: '+38 % en visitas guiadas durante el primer trimestre',
    priceEstimate: 'Desde USD 11.400',
    timeline: '8–10 semanas',
    subjectOption: 'Identidad y señalética',
    pricingBreakdown: [{ label: 'Señalética', amount: 'USD 11.400' }],
    interiorHighlights: ['Tótem de piedra'],
    image: '/sample-2.jpg',
    imageAlt: 'Fundación Piedra Mora',
  },
  {
    id: 'monografia-formas',
    title: 'Formas Estructurales',
    category: 'Editorial',
    year: '2025',
    location: 'Punta del Este',
    summary: 'Edición bilingüe de 240 páginas en papel de algodón.',
    outcome: '2.500 ejemplares impresos en primera tirada',
    priceEstimate: 'Desde USD 5.900',
    timeline: '4–6 semanas',
    subjectOption: 'Publicación o catálogo',
    pricingBreakdown: [{ label: 'Maquetación', amount: 'USD 5.900' }],
    interiorHighlights: ['Mesa de lectura'],
    image: '/sample-3.jpg',
    imageAlt: 'Monografía Formas Estructurales',
  },
];

test('filterProjects returns all projects when category is Todos', () => {
  const result = filterProjects(SAMPLE_PROJECTS, 'Todos');
  assert.equal(result.length, 3);
});

test('filterProjects filters strictly by category', () => {
  const result = filterProjects(SAMPLE_PROJECTS, 'Editorial');
  assert.equal(result.length, 1);
  assert.equal(result[0]?.id, 'monografia-formas');
});

test('validateContactForm rejects empty fields with clear Spanish messages', () => {
  const result = validateContactForm({
    name: '',
    email: 'no-valido',
    subject: '',
    message: 'Hola',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid inquiry input', () => {
  const result = validateContactForm({
    name: 'Lucía Serrano',
    email: 'lucia@estudio.uy',
    subject: 'Encargo editorial',
    message: 'Nos gustaría solicitar presupuesto para un catálogo de exposición.',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});
