export type ProjectCategory = 'Todos' | 'Arquitectura' | 'Identidad' | 'Editorial';

export interface PricingLineItem {
  label: string;
  amount: string;
}

export interface ProjectItem {
  id: 'pabellon-norte' | 'fundacion-caliza' | 'monografia-formas';
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  year: string;
  location: string;
  summary: string;
  outcome: string;
  priceEstimate: string;
  timeline: string;
  subjectOption: string;
  pricingBreakdown: PricingLineItem[];
  interiorHighlights: string[];
  image: string;
  imageAlt: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'Todos') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(input: ContactFormInput): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Indica tu nombre completo (mínimo 2 caracteres).';
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Introduce una dirección de correo electrónico válida.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Cuéntanos brevemente tu consulta (mínimo 10 caracteres).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
