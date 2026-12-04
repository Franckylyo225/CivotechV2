import type React from 'react';

export const fieldStyle: React.CSSProperties = {
  height: 52,
  border: '1.5px solid var(--gris-200)',
  borderRadius: 12,
  padding: '0 16px',
  font: 'inherit',
  fontWeight: 400,
  background: 'var(--blanc)',
  color: 'var(--encre)',
  width: '100%',
};

export const labelStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  fontWeight: 600,
  fontSize: 15,
};

export const fullWidth: React.CSSProperties = { gridColumn: '1 / -1' };

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} role="alert" style={{ color: '#B42318', fontSize: 14, fontWeight: 500 }}>
      {message}
    </span>
  );
}

/** Bandeau de résultat après envoi. */
export function FormNotice({ kind, children }: { kind: 'ok' | 'ko'; children: React.ReactNode }) {
  const ok = kind === 'ok';
  return (
    <p
      role="status"
      style={{
        gridColumn: '1 / -1',
        margin: 0,
        padding: '14px 18px',
        borderRadius: 12,
        background: ok ? 'var(--sauge-200)' : '#FEF3F2',
        color: ok ? 'var(--petrole-700)' : '#912018',
        border: `1px solid ${ok ? 'var(--sauge-400)' : '#FDA29B'}`,
        fontSize: 15,
        fontWeight: 500,
      }}
    >
      {children}
    </p>
  );
}
