import { NextResponse } from 'next/server';
import { clean, cleanMultiline, rateLimit, sendMail } from '@/lib/mail';
import { site } from '@/lib/site';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'inconnu';
  if (!rateLimit(`contact:${ip}`)) {
    return NextResponse.json({ ok: false, reason: 'rate_limited' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 });
  }

  // Anti-spam : le champ leurre doit rester vide, et un humain met plus
  // d'une seconde et demie à remplir le formulaire.
  const elapsed = Number(body.elapsed ?? 0);
  if (clean(body.trap) !== '' || (Number.isFinite(elapsed) && elapsed < 1500)) {
    // Réponse volontairement positive : inutile d'informer le robot.
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 160);
  const email = clean(body.email, 200);
  const message = cleanMultiline(body.message);
  const company = clean(body.company, 160);
  const phone = clean(body.phone, 60);
  const sector = clean(body.sector, 80);
  const locale = clean(body.locale, 8) === 'en' ? 'en' : 'fr';

  if (!name || !EMAIL.test(email) || !message) {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 });
  }

  const result = await sendMail({
    to: 'contact',
    replyTo: email,
    subject: `Demande d'infos — ${name}${company ? ` (${company})` : ''}`,
    text: [
      `Nouvelle demande depuis ${site.url} (version ${locale.toUpperCase()}).`,
      '',
      `Nom       : ${name}`,
      `Société   : ${company || '—'}`,
      `E-mail    : ${email}`,
      `Téléphone : ${phone || '—'}`,
      `Secteur   : ${sector || '—'}`,
      '',
      'Message :',
      message,
    ].join('\n'),
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, reason: result.reason },
      { status: result.reason === 'not_configured' ? 503 : 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
