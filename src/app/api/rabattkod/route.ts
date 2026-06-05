import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { BUSINESS } from '@/lib/data/business'

function getResend() {
  return new Resend(process.env.RESEND_API_KEY)
}

const rabattkodSchema = z.object({
  email: z.string().email(),
})

// Statisk rabattkod i v1. Byt ut mot genererad kod om/när det behövs.
const RABATTKOD = 'VALKOMMEN10'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = rabattkodSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json({ error: 'Ange en giltig e-postadress.' }, { status: 400 })
    }

    const { email } = result.data
    const resend = getResend()
    const from = process.env.RESEND_FROM ?? 'onboarding@resend.dev'
    const owner = process.env.RESEND_TO_OVERRIDE ?? BUSINESS.email

    // 1. Mail till besökaren med rabattkoden
    const customerHtml = [
      `<h2>Välkommen till ${BUSINESS.name}!</h2>`,
      `<p>Tack för ditt intresse. Här är din rabattkod på <strong>10% på ditt första besök</strong> när du startar ett abonnemang:</p>`,
      `<p style="font-size:24px;font-weight:bold;letter-spacing:2px;padding:12px 16px;background:#f0f4f0;border-radius:8px;display:inline-block;">${RABATTKOD}</p>`,
      `<p>Uppge koden när du bokar, så drar vi av 10% på din första faktura. Ingen bindningstid.</p>`,
      `<p>Vill du boka direkt? Ring ${BUSINESS.phone} eller svara på detta mail.</p>`,
      `<p>Vänliga hälsningar,<br/>${BUSINESS.owner} – ${BUSINESS.name}</p>`,
    ].join('\n')

    const { error: customerError } = await resend.emails.send({
      from,
      to: email,
      subject: `Din rabattkod hos ${BUSINESS.name}`,
      html: customerHtml,
    })

    if (customerError) {
      console.error('Resend (kund) error:', customerError)
      return NextResponse.json({ error: 'E-post kunde inte skickas.' }, { status: 500 })
    }

    // 2. Notis till Lukas om nytt lead
    await resend.emails.send({
      from,
      to: owner,
      replyTo: email,
      subject: `Nytt rabattkod-lead: ${email}`,
      html: [
        `<h2>Nytt lead via rabattkod-erbjudandet</h2>`,
        `<p><strong>E-post:</strong> ${email}</p>`,
        `<p>Rabattkoden (${RABATTKOD}) har skickats automatiskt till kunden.</p>`,
      ].join('\n'),
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Rabattkod API error:', error)
    return NextResponse.json({ error: 'Något gick fel.' }, { status: 500 })
  }
}
