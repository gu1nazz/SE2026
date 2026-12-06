import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { CheckCircle2, Mail, Send, ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useI18n } from '@/i18n/I18nContext';

const CONTACT_EMAIL = 'kassymgulnaz007@gmail.com';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

function validate(values: FormValues, labels: { required: string; email: string; minLength: string }): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = labels.required;
  if (!values.email.trim()) errors.email = labels.required;
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = labels.email;
  if (!values.message.trim()) errors.message = labels.required;
  else if (values.message.trim().length < MIN_MESSAGE_LENGTH) errors.message = labels.minLength;
  return errors;
}

export function ContactPage() {
  const { t } = useI18n();
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const validationLabels = {
    required: t.contact.formErrorRequired,
    email: t.contact.formErrorEmail,
    minLength: t.contact.formErrorMinLength,
  };

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate(values, validationLabels);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`${t.contact.formTitle}: ${values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus('success');
  }

  const inputClass = (hasError: boolean) =>
    `mt-1 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 shadow-sm transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-300 focus:border-primary-600 focus:ring-primary-100'
    }`;

  return (
    <>
      <PageHeader title={t.contact.title} intro={t.contact.intro} />
      <main id="main" className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal as="section" ariaLabelledBy="contact-channels">
            <h2 id="contact-channels" className="sr-only">
              {t.contact.title}
            </h2>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary-700" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-slate-500">{t.contact.emailLabel}</p>
                    <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm font-semibold text-slate-900 transition-colors hover:text-primary-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                  >
                      kassymgulnaz007@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Send className="mt-0.5 h-5 w-5 shrink-0 text-primary-700" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-slate-500">{t.contact.linkedinLabel}</p>
                    <a
                      href={t.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-slate-900 transition-colors hover:text-primary-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                    >
                      LinkedIn
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-6 rounded-xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-primary-50/50 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-primary-700" aria-hidden="true" />
                  {t.contact.privacyTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.contact.privacyText}</p>
              </div>
            </div>
          </Reveal>

          <Reveal as="section" ariaLabelledBy="contact-form-title" delay={120}>
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm"
              aria-labelledby="contact-form-title"
            >
              <h2 id="contact-form-title" className="text-xl font-semibold text-slate-900">
                {t.contact.formTitle}
              </h2>

              {status === 'success' && (
                <p
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-sm font-medium text-primary-800"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {t.contact.formSuccess}
                </p>
              )}

              <div className="mt-4">
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700">
                  {t.contact.formName}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  value={values.name}
                  onChange={handleChange}
                  placeholder={t.contact.formNamePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1 text-sm font-medium text-red-700">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700">
                  {t.contact.formEmail}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  maxLength={254}
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder={t.contact.formEmailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1 text-sm font-medium text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700">
                  {t.contact.formMessage}
                </label>
                <textarea
                  maxLength={2000}
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder={t.contact.formMessagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={inputClass(Boolean(errors.message))}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1 text-sm font-medium text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-800 hover:shadow-lg hover:shadow-primary-700/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {t.contact.formSubmit}
              </button>
            </form>
          </Reveal>
        </div>
      </main>
    </>
  );
}
