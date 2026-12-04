// Vercel function: validates a private-viewing enquiry and emails it via Resend.
// Required environment variables: RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  })

const clean = (value: unknown, max: number) =>
  String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string
  ))

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid request' }, 400)
  }

  // Honeypot: bots fill this field. Pretend success without sending anything.
  if (clean(body.website, 10)) return json({ ok: true })

  const name = clean(body.name, 120)
  const email = clean(body.email, 160)
  const phone = clean(body.phone, 40)
  const residence = clean(body.residence, 80) || 'General enquiry'
  const type = clean(body.type, 40)
  const date = clean(body.date, 20)
  const message = String(body.message ?? '').trim().slice(0, 2000)

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !body.consent) {
    return json({ error: 'Invalid enquiry' }, 400)
  }

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env
  if (!RESEND_API_KEY || !ENQUIRY_TO || !ENQUIRY_FROM) {
    console.error('Enquiry email is not configured')
    return json({ error: 'Not configured' }, 503)
  }

  const rows: [string, string][] = [
    ['Name', name], ['Email', email], ['Phone', phone], ['Residence', residence],
    ['Viewing type', type], ['Preferred timing', date], ['Message', message],
  ]

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: ENQUIRY_FROM,
      to: ENQUIRY_TO,
      reply_to: email,
      subject: `Private viewing enquiry — ${residence}`,
      html: rows
        .filter(([, v]) => v)
        .map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v).replace(/\n/g, '<br>')}</p>`)
        .join(''),
    }),
  })

  if (!response.ok) {
    console.error('Resend error', response.status)
    return json({ error: 'Delivery failed' }, 502)
  }
  return json({ ok: true })
}
