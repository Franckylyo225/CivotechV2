/**
 * Envoi transactionnel.
 *
 * Un seul fournisseur est câblé (Resend, appelé en HTTP pour éviter une
 * dépendance). Tant que RESEND_API_KEY et le ou les destinataires ne sont pas
 * renseignés, `sendMail` répond `not_configured` : le formulaire affiche alors
 * un message qui renvoie vers le téléphone et l'e-mail, au lieu de faire
 * croire à un envoi réussi.
 *
 * [À VALIDER] Destinataires des demandes d'infos et des candidatures.
 */

export type SendResult = { ok: true } | { ok: false; reason: 'not_configured' | 'failed' };

function recipients(raw: string | undefined): string[] {
  return (raw ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
}

export async function sendMail({
  to,
  subject,
  text,
  replyTo,
}: {
  to: 'contact' | 'careers';
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const list = recipients(
    to === 'contact' ? process.env.CONTACT_RECIPIENTS : process.env.CAREERS_RECIPIENTS,
  );
  const from = process.env.MAIL_FROM;

  if (!apiKey || list.length === 0 || !from) {
    console.warn(
      `[mail] Envoi impossible : ${!apiKey ? 'RESEND_API_KEY manquante' : ''}${
        list.length === 0 ? ' destinataire manquant' : ''
      }${!from ? ' MAIL_FROM manquant' : ''}. Message non transmis.`,
    );
    return { ok: false, reason: 'not_configured' };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: list,
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : null),
      }),
    });

    if (!response.ok) {
      console.error('[mail] Refus du fournisseur :', response.status, await response.text());
      return { ok: false, reason: 'failed' };
    }
    return { ok: true };
  } catch (error) {
    console.error('[mail] Échec réseau :', error);
    return { ok: false, reason: 'failed' };
  }
}

/**
 * Limitation de débit minimale, en mémoire.
 *
 * Elle ne survit pas au recyclage d'une instance serverless et ne couvre pas
 * plusieurs régions : c'est un garde-fou, pas une protection.
 * [À VALIDER] Passer à un compteur partagé (Upstash, Vercel KV) si le
 * formulaire est visé par du spam.
 */
const hits = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

export function rateLimit(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((at) => now - at < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}

/** Normalise une valeur de formulaire : coupe, borne, neutralise les sauts d'en-tête. */
export function clean(value: unknown, max = 2000): string {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max);
}

/** Le message garde ses retours à la ligne, mais reste borné. */
export function cleanMultiline(value: unknown, max = 5000): string {
  return String(value ?? '')
    .trim()
    .slice(0, max);
}
