import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from '../components/Layout.jsx';
import { SITE, whatsappLink } from '../data/site.js';

const STEPS = ['Votre projet', 'Votre besoin', 'Vos coordonnées'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const cleanText = (value) => value.trim().replace(/\r?\n/g, ' ').replace(/\s+/g, ' ');

export default function Contact({ lang = 'fr' }) {
  const { t } = useTranslation();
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
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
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
      ['Type de projet', type],
      ['Délai souhaité', delai || 'Non précisé'],
      ['Budget indicatif', budget || 'À discuter'],
      ['Description', messageText],
      ['Nom', nom],
      ['E-mail', email],
      ['Téléphone / WhatsApp', telephone || 'Non précisé'],
    ];
    if (entreprise) details.push(['Entreprise / organisation', entreprise]);
    const message = ['Bonjour NexaWeb Mali, je souhaite demander un devis.', ...details.map(([l, t]) => `${l} : ${t}`)].join('\n');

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
          <h1>{t('contact.title')}</h1>
          <p className="lead nx-muted">Parlons de votre projet.</p>
        </div>
      </section>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-7">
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
            <p className="text-muted">Étape {step + 1} sur {STEPS.length} : {STEPS[step]}</p>
            <div hidden={step !== 0}>
              <div className="mb-3">
                <label className="form-label" htmlFor="type">Type de projet</label>
                <select id="type" name="type" className="form-select" required value={form.type} onChange={onChange}>
                  <option value="">Choisir…</option>
                  <option value="site">Site vitrine</option>
                  <option value="app">Application web</option>
                </select>
                {validated && !form.type && <div className="text-danger small">Requis</div>}
              </div>
            </div>
            <div hidden={step !== 1}>
              <div className="mb-3">
                <label className="form-label" htmlFor="message">Description</label>
                <textarea id="message" name="message" className="form-control" required maxLength="1500" value={form.message} onChange={onChange}></textarea>
                {validated && !form.message.trim() && <div className="text-danger small">Requis</div>}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="delai">Délai souhaité</label>
                <input id="delai" name="delai" className="form-control" maxLength="100" value={form.delai} onChange={onChange} />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="budget">Budget indicatif</label>
                <input id="budget" name="budget" className="form-control" maxLength="100" value={form.budget} onChange={onChange} placeholder="À discuter" />
              </div>
            </div>
            <div hidden={step !== 2}>
              <div className="mb-3">
                <label className="form-label" htmlFor="nom">Nom</label>
                <input id="nom" name="nom" className="form-control" required maxLength="100" value={form.nom} onChange={onChange} />
                {validated && !form.nom.trim() && <div className="text-danger small">Requis</div>}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" className="form-control" required maxLength="254" value={form.email} onChange={onChange} aria-invalid={validated && !isValidEmail(form.email)} />
                {validated && !form.email.trim() && <div className="text-danger small">Requis</div>}
                {validated && form.email.trim() && !isValidEmail(form.email) && <div className="text-danger small">Adresse e-mail invalide</div>}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="tel">Téléphone / WhatsApp</label>
                <input id="tel" name="tel" className="form-control" maxLength="30" value={form.tel} onChange={onChange} />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="entreprise">Entreprise / organisation</label>
                <input id="entreprise" name="entreprise" className="form-control" maxLength="150" value={form.entreprise} onChange={onChange} />
              </div>
            </div>
            {submitError && <p className="text-danger" role="alert">L’envoi a échoué. Vérifiez votre connexion, puis réessayez.</p>}
            <div className="d-flex gap-2">
              {step > 0 && <button type="button" className="btn btn-secondary" onClick={back}>Retour</button>}
              {step < STEPS.length - 1 && <button type="button" className="btn btn-nx" onClick={next}>Suivant</button>}
              {step === STEPS.length - 1 && <button type="submit" className="btn btn-nx" disabled={submitting}>{submitting ? 'Envoi en cours…' : 'Envoyer la demande'}</button>}
            </div>
          </form>
        ) : (
          <div className="mt-4" role="status">
            <p>Votre demande a bien été transmise. Pour échanger rapidement, vous pouvez également nous écrire via WhatsApp :</p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-success">
              <i className="bi bi-whatsapp me-2"></i>Écrire sur WhatsApp
            </a>
          </div>
        )}
          </div>
          <div className="col-lg-5">
            <div className="nx-card p-4">
              <h2>Coordonnées</h2>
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