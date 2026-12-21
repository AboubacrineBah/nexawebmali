import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from '../components/Layout.jsx';
import { SITE, whatsappLink } from '../data/site.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const cleanText = (value) => value.trim().replace(/\r?\n/g, ' ').replace(/\s+/g, ' ');

export default function Contact({ lang = 'fr' }) {
  const { t } = useTranslation();
  const steps = t('app.contact.steps', { returnObjects: true });
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ nom: '', email: '', tel: '', type: '', delai: '', budget: '', message: '', entreprise: '', website: '' });
  const [sent, setSent] = useState(false);
  const [waUrl, setWaUrl] = useState('#');
  const [validated, setValidated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSubmitError(false);
  };

  const isValidEmail = (email) => EMAIL_PATTERN.test(email.trim());
  const isValidStep = () => {
    if (step === 0) return Boolean(form.type);
    if (step === 1) return Boolean(form.message.trim());
    return Boolean(form.nom.trim()) && isValidEmail(form.email);
  };

  const next = () => {
    setValidated(true);
    if (!isValidStep()) return;
    setValidated(false);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (e) => {
    e.preventDefault();
    setValidated(true);
    if (form.website) return; // honeypot
    if (!form.nom.trim() || !isValidEmail(form.email) || !form.message.trim()) return;
    const nom = cleanText(form.nom);
    const email = form.email.trim();
    const telephone = cleanText(form.tel);
    const entreprise = cleanText(form.entreprise);
    const type = cleanText(form.type);
    const delai = cleanText(form.delai);
    const budget = cleanText(form.budget);
    const messageText = cleanText(form.message);
    const details = [
      [t('app.contact.whatsappDetails.projectType'), t(`app.contact.types.${form.type}`)],
      [t('app.contact.whatsappDetails.delay'), delai || t('app.contact.unspecified')],
      [t('app.contact.whatsappDetails.budget'), budget || t('app.contact.toDiscuss')],
      [t('app.contact.whatsappDetails.description'), messageText],
      [t('app.contact.whatsappDetails.name'), nom],
      [t('app.contact.whatsappDetails.email'), email],
      [t('app.contact.whatsappDetails.phone'), telephone || t('app.contact.unspecified')],
    ];
    if (entreprise) details.push([t('app.contact.whatsappDetails.company'), entreprise]);
    const message = [t('app.contact.quoteMessage'), ...details.map(([label, value]) => `${label}: ${value}`)].join('\n');

    const submission = new URLSearchParams({
      'form-name': 'contact',
      nom,
      email,
      tel: telephone,
      entreprise,
      type,
      delai,
      budget,
      message: messageText,
      website: form.website,
    });

    setSubmitting(true);
    setSubmitError(false);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: submission.toString(),
      });
      if (!response.ok) throw new Error(`Netlify Forms returned ${response.status}`);
      setWaUrl(whatsappLink(message));
      setSent(true);
    } catch (error) {
      console.error('Impossible d’envoyer la demande via Netlify Forms.', error);
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout lang={lang}>
      <section className="nx-dark nx-hero py-5">
        <div className="container py-lg-5">
          <h1>{t('app.contact.title')}</h1>
          <p className="lead nx-muted">{t('app.contact.subtitle')}</p>
        </div>
      </section>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-7">
            <a
              className="btn btn-outline-success mb-3"
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                'Bonjour NexaWeb MALI, je souhaite demander un devis.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-whatsapp me-2" aria-hidden="true"></i>
              {t('app.contact.writeWhatsApp')}
            </a>
            {!sent ? (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="website"
                onSubmit={onSubmit}
                className="mt-4"
                noValidate
                aria-busy={submitting}
              >
                <input type="hidden" name="form-name" value="contact" />
                <input type="text" name="website" value={form.website} onChange={onChange} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <p className="text-muted">{t('app.contact.stepProgress', { current: step + 1, total: steps.length, step: steps[step] })}</p>
                <div hidden={step !== 0}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="type">{t('app.contact.projectType')}</label>
                    <select id="type" name="type" className="form-select" required value={form.type} onChange={onChange}>
                      <option value="">{t('app.contact.choose')}</option>
                      <option value="site">{t('app.contact.types.site')}</option>
                      <option value="app">{t('app.contact.types.app')}</option>
                    </select>
                    {validated && !form.type && <div className="text-danger small">{t('app.contact.required')}</div>}
                  </div>
                </div>
                <div hidden={step !== 1}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="message">{t('app.contact.description')}</label>
                    <textarea id="message" name="message" className="form-control" required maxLength="1500" value={form.message} onChange={onChange}></textarea>
                    {validated && !form.message.trim() && <div className="text-danger small">{t('app.contact.required')}</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="delai">{t('app.contact.delay')}</label>
                    <input id="delai" name="delai" className="form-control" maxLength="100" value={form.delai} onChange={onChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="budget">{t('app.contact.budget')}</label>
                    <input id="budget" name="budget" className="form-control" maxLength="100" value={form.budget} onChange={onChange} placeholder={t('app.contact.budgetPlaceholder')} />
                  </div>
                </div>
                <div hidden={step !== 2}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="nom">{t('app.contact.name')}</label>
                    <input id="nom" name="nom" className="form-control" required maxLength="100" value={form.nom} onChange={onChange} />
                    {validated && !form.nom.trim() && <div className="text-danger small">{t('app.contact.required')}</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="email">{t('app.contact.email')}</label>
                    <input id="email" name="email" type="email" className="form-control" required maxLength="254" value={form.email} onChange={onChange} aria-invalid={validated && !isValidEmail(form.email)} />
                    {validated && !form.email.trim() && <div className="text-danger small">{t('app.contact.required')}</div>}
                    {validated && form.email.trim() && !isValidEmail(form.email) && <div className="text-danger small">{t('app.contact.invalidEmail')}</div>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="tel">{t('app.contact.phone')}</label>
                    <input id="tel" name="tel" className="form-control" maxLength="30" value={form.tel} onChange={onChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="entreprise">{t('app.contact.company')}</label>
                    <input id="entreprise" name="entreprise" className="form-control" maxLength="150" value={form.entreprise} onChange={onChange} />
                  </div>
                </div>
                {submitError && <p className="text-danger" role="alert">{t('app.contact.submitError')}</p>}
                <div className="d-flex gap-2">
                  {step > 0 && <button type="button" className="btn btn-secondary" onClick={back}>{t('app.contact.back')}</button>}
                  {step < steps.length - 1 && <button type="button" className="btn btn-nx" onClick={next}>{t('app.contact.next')}</button>}
                  {step === steps.length - 1 && <button
                    type="submit"
                    className="btn text-white"
                    style={{ backgroundColor: '#3E8E63' }}
                    disabled={submitting}
                  >
                    {submitting
                      ? t('app.contact.submitting')
                      : t('app.contact.submit')}
                  </button>}
                </div>
              </form>
            ) : (
              <div className="mt-4" role="status">
                <p>{t('app.contact.success')}</p>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-success">
                  <i className="bi bi-whatsapp me-2"></i>{t('app.contact.writeWhatsApp')}
                </a>
              </div>
            )}
          </div>
          <div className="col-lg-5">
            <div className="nx-card p-4">
              <h2>{t('app.contact.detailsTitle')}</h2>
              <ul className="list-unstyled mb-0">
                <li className="mb-2"><i className="bi bi-envelope me-2"></i><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li className="mb-2"><i className="bi bi-telephone me-2"></i><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>
                <li className="mb-2"><i className="bi bi-whatsapp me-2"></i><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                <li className="mb-2"><i className="bi bi-geo-alt me-2"></i>{SITE.address}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}