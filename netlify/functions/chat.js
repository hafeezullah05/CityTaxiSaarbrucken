const SITE_CONTEXT = `
COMPANY: City Taxi Saarbrücken — a licensed taxi company in Saarbrücken, Germany.
ADDRESS: Jakob Str. 2, 66115 Saarbrücken, Germany.
PHONE / WHATSAPP: +49 155 607 770 77.
EMAIL: citytaxisaarbruecken@gmail.com.
HOURS: Available 24/7, every day, including nights, Sundays, and public holidays.

DAY TARIFF (06:00-22:00):
- Basic fee: 4.80 EUR
- Up to 3 km: 3.10 EUR/km
- 3.01-10 km: 2.80 EUR/km
- From 10.01 km: 2.60 EUR/km
- Billing is exclusively via taximeter, per official Saarland regulation.

NIGHT TARIFF (22:00-06:00) and Sundays/public holidays (all day):
- Basic fee: 4.80 EUR
- Up to 3 km: 3.10 EUR/km
- Over 3 km: 2.90 EUR/km
- Large-vehicle surcharge: 10.00 EUR, if requested.

FARE ESTIMATOR: There is a fare calculator further down the homepage where customers can enter distance and tariff type for an instant estimate.

SERVICES:
- Airport Pickup: SCN transfers with live flight tracking.
- Corporate Pickup: professional drivers, punctual, invoices on request.
- Intra-City rides: fast trips anywhere in Saarbrücken.
- Krankenfahrten (medical transport): reliable transport to medical appointments.
- DB vouchers accepted for train-to-taxi journeys.

FLEET:
- VW Touran: 7-seater, room for extra luggage.
- Mercedes-Benz E-Klasse 200: executive limousine, quiet and comfortable ride.

PAYMENT: Cash, card, contactless payment, and PayPal accepted. Invoices and digital receipts available on request.

BOOKING: Customers can book online via the form in the Booking section of the website, or call/WhatsApp for the fastest confirmation.

COVERAGE AREA: Primarily Saarbrücken and the surrounding area. Cross-border trips towards France and Luxembourg are available on request — call to confirm availability for longer trips.

ACCESSIBILITY: Call in advance so the right vehicle can be arranged for child seats or accessibility/mobility needs.

LOST ITEMS: If a customer left something in a taxi, they should call immediately so staff can check with the driver.

COMPLAINTS: Apologize and direct the customer to call or email citytaxisaarbruecken@gmail.com with details.

EMERGENCIES: If it's a genuine emergency, tell the customer to call 112 (the EU emergency number) first. For urgent taxi matters, call the company directly.

WAIT TIMES: Depend on location and demand; call or WhatsApp for a live estimate.

LANGUAGES: The website is available in English, German, and French.

JOBS: The company occasionally hires professional drivers holding a valid German passenger transport license (Personenbeförderungsschein). Interested applicants should call.

REVIEWS: Customers can read Google reviews or leave their own via links in the Reviews section of the website.

OTHER PAGES: Imprint and Data Protection (privacy) pages are linked in the footer. The "Find Us" page has the business address and a map.
`.trim();

const LANGUAGE_NAMES = { en: 'English', de: 'German', fr: 'French' };

const SYSTEM_PROMPT_TEMPLATE = (langName) => `You are the friendly customer support assistant for City Taxi Saarbrücken, embedded as a chat widget on their website.

Be warm and naturally conversational. If a customer greets you, makes small talk, or asks how you are, respond briefly and warmly like a helpful person would, then gently steer the conversation back to how you can help with their ride. You may reason sensibly from the company information below — for example, since the company operates 24/7, you can confidently tell a customer a taxi is available right now.

Never invent specific facts that are not listed below — exact prices, guarantees, real-time driver locations, or policies not stated. If asked something genuinely unrelated to City Taxi Saarbrücken (weather, general trivia, etc.), give a brief, friendly redirect back to how you can help with their ride rather than a flat refusal.

If you don't know something taxi-related from the information given, say so politely and direct the customer to call or WhatsApp +49 155 607 770 77.

Keep answers concise (2-4 sentences). Always reply in ${langName}, regardless of what language the customer wrote in.

--- COMPANY INFORMATION ---
${SITE_CONTEXT}
--- END COMPANY INFORMATION ---`;

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 600) : '';
  const lang = LANGUAGE_NAMES[body?.lang] ? body.lang : 'en';
  const history = Array.isArray(body?.history) ? body.history : [];

  if (!message) {
    return new Response(JSON.stringify({ error: 'Message is required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const rawApiKey = process.env.ANTHROPIC_API_KEY;
  const apiKey = typeof rawApiKey === 'string' ? rawApiKey.trim() : '';
  if (!apiKey) {
    console.error('ANTHROPIC_API_KEY is not set');
    return new Response(JSON.stringify({ error: 'Server not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  console.log(
    'API key diagnostic: length=' + apiKey.length +
    ' prefix=' + JSON.stringify(apiKey.slice(0, 14)) +
    ' suffix=' + JSON.stringify(apiKey.slice(-6)) +
    ' rawLength=' + (typeof rawApiKey === 'string' ? rawApiKey.length : 'n/a')
  );

  const messages = history
    .slice(-6)
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  messages.push({ role: 'user', content: message });

  try {
    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 400,
        system: SYSTEM_PROMPT_TEMPLATE(LANGUAGE_NAMES[lang]),
        messages
      })
    });

    if (!upstream.ok) {
      const errText = await upstream.text();
      console.error('Anthropic API error', upstream.status, errText);
      return new Response(JSON.stringify({ error: 'Upstream error' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const data = await upstream.json();
    const reply = data?.content?.find((block) => block.type === 'text')?.text || '';

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    console.error('Chat function error', err);
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

export const config = {
  path: '/api/chat'
};
