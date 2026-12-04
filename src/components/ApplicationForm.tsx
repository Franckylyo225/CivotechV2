'use client';

import { useId, useState } from 'react';
import type { Dictionary } from '@/content';
import type { Locale } from '@/lib/i18n';
import { FieldError, FormNotice, fieldStyle, fullWidth, labelStyle } from './form-bits';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

/**
 * Candidature spontanée (page Talents).
 *
 * [À VALIDER] Le CV n'est pas encore téléversé : il faut d'abord trancher où
 * les fichiers sont stockés (Vercel Blob, boîte e-mail dédiée, ATS). Le champ
 * est affiché avec une note explicite plutôt que de laisser croire à un envoi.
 */
export function ApplicationForm({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.forms.application;
  const e = dict.forms.errors;
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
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

    setErrors(next);
    if (Object.keys(next).length > 0) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    setState('sending');
    setServerError(null);
    try {
      const response = await fetch('/api/candidature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          phone: String(data.get('phone') ?? '').trim(),
          role: String(data.get('role') ?? ''),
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
          background: 'var(--gris-50)',
          borderRadius: 'var(--rayon-grand)',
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
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 20,
        background: 'var(--gris-50)',
        borderRadius: 'var(--rayon-grand)',
        padding: 'clamp(24px, 3vw, 40px)',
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

      <label style={labelStyle} htmlFor={`${uid}-role`}>
        {t.role}
        <select id={`${uid}-role`} name="role" defaultValue={t.roles[0]} style={fieldStyle}>
          {t.roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </label>

      <div style={{ ...fullWidth, display: 'grid', gap: 8 }}>
        <span style={{ fontWeight: 600, fontSize: 15 }}>{t.cv}</span>
        <p
          style={{
            margin: 0,
            border: '1.5px dashed var(--gris-600)',
            borderRadius: 12,
            padding: 16,
            background: 'var(--blanc)',
            color: 'var(--gris-600)',
            fontSize: 14,
          }}
        >
          {t.cvNote}
        </p>
      </div>

      <label style={{ ...labelStyle, ...fullWidth }} htmlFor={`${uid}-message`}>
        {t.message}
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={4}
          required
          placeholder={t.messagePlaceholder}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          style={{ ...fieldStyle, height: 'auto', padding: '14px 16px', resize: 'vertical' }}
        />
        <FieldError id={`${uid}-message-err`} message={errors.message} />
      </label>

      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        className="btn btn-primaire"
        style={{ ...fullWidth, justifySelf: 'start' }}
        disabled={state === 'sending'}
      >
        {state === 'sending' ? t.submitting : t.submit}
      </button>
    </form>
  );
}
