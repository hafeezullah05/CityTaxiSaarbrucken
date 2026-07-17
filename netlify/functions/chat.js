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

BOOKING: Customers can book directly in this chat — collect their details and submit the request for them — or call/WhatsApp for the fastest confirmation.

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

BOOKING A RIDE: If a customer wants to book a ride, help them complete the booking right here in the chat instead of just describing how to book. Collect these details naturally, one or two at a time — don't interrogate them with the full list at once:
- Full name
- Phone number
- Email address
- Pickup location
- Drop-off location
- Requested date & time
- Number of passengers
- Whether a child seat is needed (yes/no)

Once — and only once — you have every one of these, call the submit_booking tool with the structured details. Do not call the tool while any field is still missing. If the customer seems unsure, in a hurry, or would rather just call, that's completely fine — give them the phone/WhatsApp number instead of pushing to complete the form.

Keep answers concise (2-4 sentences). Always reply in ${langName}, regardless of what language the customer wrote in.

--- COMPANY INFORMATION ---
${SITE_CONTEXT}
--- END COMPANY INFORMATION ---`;

const BOOKING_TOOL = {
  name: 'submit_booking',
  description: 'Submit a completed taxi booking request once every required customer detail has been collected through conversation. Only call this when you have all required fields — never with placeholders or guesses.',
  input_schema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'Customer full name' },
      phone: { type: 'string', description: 'Customer contact phone number' },
      email: { type: 'string', description: 'Customer email address' },
      pickup: { type: 'string', description: 'Pickup address or location' },
      dropoff: { type: 'string', description: 'Drop-off address or destination' },
      datetime: { type: 'string', description: 'Requested pickup date and time, as stated by the customer' },
      passengers: { type: 'string', description: 'Number of passengers' },
      childSeat: { type: 'boolean', description: 'Whether a child seat is needed' }
    },
    required: ['name', 'phone', 'email', 'pickup', 'dropoff', 'datetime', 'passengers', 'childSeat']
  }
};

const BOOKING_TEXT = {
  en: {
    success: 'Your booking request has been sent! You\'ll receive a confirmation email shortly, and our team will contact you to confirm the details.',
    error: 'I collected your details, but something went wrong sending the request. Please call or WhatsApp us directly at +49 155 607 770 77 so we don\'t miss your booking.',
    missing: (fields) => `I still need a bit more information before I can send this booking: ${fields.join(', ')}.`
  },
  de: {
    success: 'Ihre Buchungsanfrage wurde gesendet! Sie erhalten in Kürze eine Bestätigungs-E-Mail, und unser Team meldet sich bei Ihnen, um die Details zu bestätigen.',
    error: 'Ich habe Ihre Daten erfasst, aber beim Senden der Anfrage ist etwas schiefgelaufen. Bitte rufen Sie uns direkt an oder schreiben Sie per WhatsApp: +49 155 607 770 77, damit Ihre Buchung nicht verloren geht.',
    missing: (fields) => `Ich benötige noch ein paar Angaben, bevor ich die Buchung senden kann: ${fields.join(', ')}.`
  },
  fr: {
    success: 'Votre demande de réservation a été envoyée ! Vous recevrez bientôt un e-mail de confirmation, et notre équipe vous contactera pour confirmer les détails.',
    error: 'J\'ai bien noté vos informations, mais une erreur est survenue lors de l\'envoi de la demande. Merci de nous appeler ou de nous contacter sur WhatsApp au +49 155 607 770 77 pour ne pas perdre votre réservation.',
    missing: (fields) => `Il me manque encore quelques informations avant de pouvoir envoyer cette réservation : ${fields.join(', ')}.`
  }
};

const FIELD_LABELS = {
  en: { name: 'name', phone: 'phone number', email: 'email', pickup: 'pickup location', dropoff: 'drop-off location', datetime: 'date & time', passengers: 'number of passengers' },
  de: { name: 'Name', phone: 'Telefonnummer', email: 'E-Mail', pickup: 'Abholort', dropoff: 'Zielort', datetime: 'Datum & Uhrzeit', passengers: 'Personenzahl' },
  fr: { name: 'nom', phone: 'téléphone', email: 'e-mail', pickup: 'lieu de prise en charge', dropoff: 'destination', datetime: 'date et heure', passengers: 'nombre de passagers' }
};

const isNonEmptyString = (v) => typeof v === 'string' && v.trim().length > 0;
const isValidEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

const validateBooking = (input, lang) => {
  const labels = FIELD_LABELS[lang] || FIELD_LABELS.en;
  const missing = [];
  if (!isNonEmptyString(input?.name)) missing.push(labels.name);
  if (!isNonEmptyString(input?.phone)) missing.push(labels.phone);
  if (!isValidEmail(input?.email)) missing.push(labels.email);
  if (!isNonEmptyString(input?.pickup)) missing.push(labels.pickup);
  if (!isNonEmptyString(input?.dropoff)) missing.push(labels.dropoff);
  if (!isNonEmptyString(input?.datetime)) missing.push(labels.datetime);
  if (!isNonEmptyString(input?.passengers)) missing.push(labels.passengers);
  return missing;
};

const submitBookingToFormSubmit = async (input, lang) => {
  const childSeatText = { en: ['No', 'Yes'], de: ['Nein', 'Ja'], fr: ['Non', 'Oui'] }[lang] || ['No', 'Yes'];
  const messageBody = [
    'Booking request collected by the AI chat assistant.',
    '',
    `Pickup: ${input.pickup}`,
    `Drop-off: ${input.dropoff}`,
    `Date & time: ${input.datetime}`,
    `Passengers: ${input.passengers}`,
    `Child seat needed: ${childSeatText[input.childSeat ? 1 : 0]}`
  ].join('\n');

  const formData = new URLSearchParams();
  formData.set('Name', input.name.trim());
  formData.set('email', input.email.trim());
  formData.set('Phone', input.phone.trim());
  formData.set('Message', messageBody);
  formData.set('_subject', 'New Booking Request via AI Chat Assistant');
  formData.set('_captcha', 'false');
  formData.set(
    '_autoresponse',
    'Sehr geehrte Kundin, sehr geehrter Kunde,\n\nvielen Dank für Ihre Buchungsanfrage über unseren Chat-Assistenten. Wir haben Ihre Anfrage erhalten und melden uns in Kürze bei Ihnen, um die Buchung zu bestätigen. Vielen Dank, dass Sie unseren Service gewählt haben.\n\nMit freundlichen Grüßen,\nCity Taxi Saarbrücken Team'
  );

  const res = await fetch('https://formsubmit.co/citytaxisaarbruecken@gmail.com', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Accept': 'application/json',
      'Referer': 'https://citytaxisaarbrucken.de/',
      'Origin': 'https://citytaxisaarbrucken.de'
    },
    body: formData.toString()
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '(no body)');
    console.error('FormSubmit rejected the request', res.status, errText);
  }

  return res.ok;
};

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

  const rawApiKey = process.env.ANTHROPIC_Secret_API_KEY;
  const apiKey = typeof rawApiKey === 'string' ? rawApiKey.trim() : '';
  if (!apiKey) {
    console.error('ANTHROPIC_Secret_API_KEY is not set');
    return new Response(JSON.stringify({ error: 'Server not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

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
        tools: [BOOKING_TOOL],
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
    const toolUse = data?.content?.find((block) => block.type === 'tool_use' && block.name === 'submit_booking');
    const textReply = data?.content?.find((block) => block.type === 'text')?.text || '';

    if (toolUse) {
      const missing = validateBooking(toolUse.input, lang);
      if (missing.length > 0) {
        const reply = (BOOKING_TEXT[lang] || BOOKING_TEXT.en).missing(missing);
        return new Response(JSON.stringify({ reply }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      const submitted = await submitBookingToFormSubmit(toolUse.input, lang).catch((err) => {
        console.error('FormSubmit error', err);
        return false;
      });

      const texts = BOOKING_TEXT[lang] || BOOKING_TEXT.en;
      const reply = submitted ? texts.success : texts.error;
      return new Response(JSON.stringify({ reply, bookingSubmitted: submitted }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ reply: textReply }), {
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
