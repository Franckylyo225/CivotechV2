'use client';

import { useEffect, useId, useState } from 'react';
import type { Dictionary } from '@/content';
import type { Locale } from '@/lib/i18n';
import { FieldError, FormNotice, fieldStyle, fullWidth, labelStyle } from './form-bits';

type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>;

/**
 * Formulaire de demande d'infos.
 *
 * Anti-spam : champ leurre (honeypot) + horodatage du rendu, tous deux
 * vérifiés côté serveur dans /api/contact.
 */
export function ContactForm({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.forms.contact;
  const e = dict.forms.errors;
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});

  /*
    Secteur présélectionné depuis « Demander un devis » de l'accueil, qui passe
    le nom du secteur en paramètre.

    Lu après le montage, et non avec `useSearchParams` : la page est générée
    statiquement, et ce hook l'y ferait basculer en rendu purement client —
    le formulaire disparaîtrait du HTML servi. Ici le menu part vide, comme
    dans le HTML statique, et se positionne à l'hydratation.

    Seules les valeurs de la liste sont retenues : un paramètre fantaisiste, ou
    rédigé dans l'autre langue, laisse simplement le choix vide plutôt que
    d'ajouter une option inconnue au menu.
  */
  const [secteur, setSecteur] = useState('');
  useEffect(() => {
    const demande = new URLSearchParams(window.location.search).get('secteur');
    if (demande && t.sectors.includes(demande)) setSecteur(demande);
  }, [t.sectors]);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const next: Errors = {};
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!name) next.name = e.required;
    if (!email) next.email = e.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = e.email;
    if (!message) next.message = e.required;
    if (!data.get('consent')) next.consent = e.consent;

    setErrors(next);
    if (Object.keys(next).length > 0) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    setState('sending');
    setServerError(null);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          company: String(data.get('company') ?? '').trim(),
          phone: String(data.get('phone') ?? '').trim(),
          sector: String(data.get('sector') ?? ''),
          locale,
          trap: String(data.get('website') ?? ''),
          elapsed: Date.now() - startedAt,
        }),
      });
      if (response.ok) {
        setState('sent');
        form.reset();
        return;
      }
      const body = (await response.json().catch(() => null)) as { reason?: string } | null;
      setServerError(
        body?.reason === 'not_configured'
          ? e.notConfigured
          : body?.reason === 'rate_limited'
            ? e.tooMany
            : e.generic,
      );
      setState('error');
    } catch {
      setServerError(e.generic);
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <div
        style={{
          background: 'var(--blanc)',
          color: 'var(--encre)',
          borderRadius: 'var(--rayon-bloc)',
          padding: 40,
          display: 'grid',
          gap: 18,
        }}
      >
        <FormNotice kind="ok">{t.success}</FormNotice>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      style={{
        background: 'var(--blanc)',
        color: 'var(--encre)',
        borderRadius: 'var(--rayon-bloc)',
        padding: 'clamp(24px, 3vw, 40px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 18,
      }}
    >
      {state === 'error' && serverError && <FormNotice kind="ko">{serverError}</FormNotice>}

      <label style={labelStyle} htmlFor={`${uid}-name`}>
        {t.name}
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder={t.namePlaceholder}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? `${uid}-name-err` : undefined}
          style={fieldStyle}
        />
        <FieldError id={`${uid}-name-err`} message={errors.name} />
      </label>

      <label style={labelStyle} htmlFor={`${uid}-company`}>
        {t.company}
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          autoComplete="organization"
          placeholder={t.companyPlaceholder}
          style={fieldStyle}
        />
      </label>

      <label style={labelStyle} htmlFor={`${uid}-email`}>
        {t.email}
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={t.emailPlaceholder}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? `${uid}-email-err` : undefined}
          style={fieldStyle}
        />
        <FieldError id={`${uid}-email-err`} message={errors.email} />
      </label>

      <label style={labelStyle} htmlFor={`${uid}-phone`}>
        {t.phone}
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={t.phonePlaceholder}
          style={fieldStyle}
        />
      </label>

      <label style={{ ...labelStyle, ...fullWidth }} htmlFor={`${uid}-sector`}>
        {t.sector}
        <select
          id={`${uid}-sector`}
          name="sector"
          value={secteur}
          onChange={(ev) => setSecteur(ev.target.value)}
          style={fieldStyle}
        >
          <option value="">{t.sectorPlaceholder}</option>
          {t.sectors.map((sector) => (
            <option key={sector} value={sector}>
              {sector}
            </option>
          ))}
        </select>
      </label>

      <label style={{ ...labelStyle, ...fullWidth }} htmlFor={`${uid}-message`}>
        {t.message}
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          required
          placeholder={t.messagePlaceholder}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          style={{ ...fieldStyle, height: 'auto', padding: '14px 16px', resize: 'vertical' }}
        />
        <FieldError id={`${uid}-message-err`} message={errors.message} />
      </label>

      {/* Champ leurre : invisible pour les humains, rempli par les robots. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div style={fullWidth}>
        <label
          htmlFor={`${uid}-consent`}
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
            fontSize: 14,
            color: 'var(--gris-600)',
          }}
        >
          <input
            id={`${uid}-consent`}
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? 'true' : undefined}
            aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
            style={{
              width: 20,
              height: 20,
              marginTop: 2,
              accentColor: 'var(--petrole-500)',
              flex: 'none',
            }}
          />
          {t.consent}
        </label>
        <FieldError id={`${uid}-consent-err`} message={errors.consent} />
      </div>

      <button
        type="submit"
        className="btn btn-primaire"
        style={{ ...fullWidth, padding: '18px 30px' }}
        disabled={state === 'sending'}
      >
        {state === 'sending' ? t.submitting : t.submit}
      </button>
    </form>
  );
}
