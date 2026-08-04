import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const { nom, prenom, email, service, message, hp } = body as Record<string, string>;

  // Honeypot : les bots remplissent ce champ caché, les humains non.
  if (hp) {
    return NextResponse.json({ ok: true });
  }

  if (!nom?.trim() || !prenom?.trim() || !email?.trim() || !service?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "Tous les champs sont requis." }, { status: 400 });
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_URL;

  if (!webhookUrl) {
    console.error("CONTACT_URL n'est pas configuré.");
    return NextResponse.json(
      { error: "Le service de contact n'est pas encore configuré." },
      { status: 500 },
    );
  }

  const payload = {
    nom: nom.trim(),
    prenom: prenom.trim(),
    email: email.trim(),
    service: service.trim(),
    message: message.trim(),
    date: new Date().toISOString(),
    source: "portfolio.bryan-tchajip.com/contact",
  };

  try {
    const zapierResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });

    if (!zapierResponse.ok) throw new Error(`Zapier a répondu ${zapierResponse.status}`);
  } catch (error) {
    console.error("Échec de l'envoi vers Zapier :", error);
    return NextResponse.json({ error: "Échec de l'envoi du message." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
