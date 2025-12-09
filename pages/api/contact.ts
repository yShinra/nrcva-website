import type { NextApiRequest, NextApiResponse } from 'next'
import sgMail from '@sendgrid/mail'

type Data = {
  ok?: boolean
  error?: string
}

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY
const FROM_EMAIL = process.env.FROM_EMAIL
const TO_EMAIL = process.env.TO_EMAIL

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY)
}

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!SENDGRID_API_KEY || !FROM_EMAIL || !TO_EMAIL) {
    return res.status(500).json({ error: 'Email service not configured' })
  }

  const { name, email, message } = req.body
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    await sgMail.send({
      to: TO_EMAIL,
      from: FROM_EMAIL,
      subject: `Új üzenet: ${name} — NRCVA weboldal`,
      text: `Név: ${name}\nEmail: ${email}\n\nÜzenet:\n${message}`,
      html: `<p><strong>Név:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Üzenet:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>`
    })

    return res.status(200).json({ ok: true })
  } catch (err: any) {
    console.error('SendGrid error', err)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
