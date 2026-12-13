import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { STUDIO_DETAILS } from '../data/siteContent';
import { validateContactForm, type ContactFormErrors } from '../utils/validation';

interface ContactSectionProps {
  prefilledSubject?: string;
}

interface SubmissionSuccess {
  name: string;
  referenceId: string;
}

export function ContactSection({ prefilledSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject || 'Página web estática');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
      setSubmitted(null);
    }
  }, [prefilledSubject]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const validation = validateContactForm({ name, email, subject, message });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        errors?: ContactFormErrors;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        if (payload.error) {
          setServerError(payload.error);
        }
        return;
      }

      setSubmitted({
        name: name.trim(),
        referenceId: payload.referenceId ?? 'VAL-REG',
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setServerError('No se pudo conectar con el servidor. Inténtalo de nuevo en unos instantes.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contacto" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-500">Contacto directo</p>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-slate-900 text-balance">
                Conversemos sobre su próximo proyecto.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Escríbanos con los detalles esenciales de su encargo. Respondemos personalmente en
                un plazo máximo de dos días laborables.
              </p>
            </div>

            <dl className="space-y-4 border-t border-slate-200 pt-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-slate-500">Estudio</dt>
                <dd className="mt-1 text-slate-900">{STUDIO_DETAILS.address}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Correo electrónico</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${STUDIO_DETAILS.email}`}
                    className="font-medium text-blue-800 hover:underline"
                  >
                    {STUDIO_DETAILS.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Teléfono y horario</dt>
                <dd className="mt-1 text-slate-900 tabular-nums">
                  {STUDIO_DETAILS.phone} · {STUDIO_DETAILS.hours}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-4 py-6" role="status">
                  <div className="flex items-center gap-3 text-slate-900">
                    <CheckCircle2 className="h-6 w-6 text-blue-800 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-medium">
                      Consulta registrada, {submitted.name}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Referencia asignada:{' '}
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {submitted.referenceId}
                    </span>
                    . Si necesita ampliar información, también puede escribir directamente a{' '}
                    {STUDIO_DETAILS.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Ana Morales"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        className="mt-1.5 block min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                      />
                      {errors.name && (
                        <p id="error-name" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ana@institucion.uy"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className="mt-1.5 block min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Tipo de encargo
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 block min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                    >
                      <option value="Página web estática">Página web estática</option>
                      <option value="Arquitectura y espacio expositivo">
                        Arquitectura y espacio expositivo
                      </option>
                      <option value="Identidad y señalética">Identidad y señalética</option>
                      <option value="Publicación o catálogo">Publicación o catálogo</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Descripción breve
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Indique objetivos, plazos estimados o enlace de referencia..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className="mt-1.5 block w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                    />
                    {errors.message && (
                      <p id="error-message" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {serverError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500">
                      Sin boletines ni seguimiento comercial.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-11 items-center justify-center rounded-md bg-blue-800 px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-900 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                    >
                      {isSubmitting ? 'Enviando…' : 'Enviar consulta'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
