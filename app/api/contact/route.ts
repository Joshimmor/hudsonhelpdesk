import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const TO = 'joshua@hudsonhelpdesk.xyz'
const CC = 'helpdesk@hudsonhelpdesk.xyz'
const FROM = 'noreply@hudsonhelpdesk.xyz'

// ─── Qualify funnel email template ────────────────────────────────────────────
function qualifyEmailHtml(data: Record<string, string>) {
  const qualified = data.qualified === 'YES'
  const statusColor = qualified ? '#16a34a' : '#6b7280'
  const statusBg = qualified ? '#f0fdf4' : '#f9fafb'
  const statusText = qualified ? '✅ QUALIFIED — Free Website' : '❌ NOT QUALIFIED — Offered Paid Options'

  return `
  <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; color: #0B1F3A;">
    <div style="background: #0B1F3A; padding: 24px 32px; border-radius: 12px 12px 0 0;">
      <h1 style="color: #fff; margin: 0; font-size: 22px;">Hudson Help Desk</h1>
      <p style="color: rgba(255,255,255,0.6); margin: 4px 0 0; font-size: 14px;">New qualification form submission</p>
    </div>

    <div style="border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px; padding: 32px;">

      <div style="background: ${statusBg}; border: 1px solid ${statusColor}33; border-radius: 8px; padding: 14px 18px; margin-bottom: 28px;">
        <p style="margin: 0; font-weight: 600; color: ${statusColor}; font-size: 15px;">${statusText}</p>
      </div>

      <h2 style="font-size: 16px; margin: 0 0 16px; color: #0B1F3A;">Contact Details</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        ${row('Name', data.name)}
        ${row('Business', data.business || '—')}
        ${row('Email', `<a href="mailto:${data.email}" style="color:#2563EB;">${data.email}</a>`)}
        ${row('Phone', data.phone || '—')}
        ${row('Business Type', data.type || '—')}
      </table>

      <h2 style="font-size: 16px; margin: 28px 0 16px; color: #0B1F3A;">Qualification Answers</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        ${row('Location', data.location)}
        ${row('Employees', data.size)}
        ${row('IT Needs', data.it_needs || '—')}
        ${row('Has Website', data.has_website)}
      </table>

      <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
        <a href="mailto:${data.email}" style="background:#0B1F3A; color:#fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 600;">
          Reply to ${data.name} →
        </a>
      </div>
    </div>
  </div>`
}

// ─── Main contact form email template ─────────────────────────────────────────
function contactEmailHtml(data: Record<string, string>) {
  return `
  <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; color: #0B1F3A;">
    <div style="background: #0B1F3A; padding: 24px 32px; border-radius: 12px 12px 0 0;">
      <h1 style="color: #fff; margin: 0; font-size: 22px;">Hudson Help Desk</h1>
      <p style="color: rgba(255,255,255,0.6); margin: 4px 0 0; font-size: 14px;">New contact form submission</p>
    </div>

    <div style="border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px; padding: 32px;">

      <h2 style="font-size: 16px; margin: 0 0 16px; color: #0B1F3A;">Contact Details</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        ${row('Name', data.name)}
        ${row('Business', data.business || '—')}
        ${row('Email', `<a href="mailto:${data.email}" style="color:#2563EB;">${data.email}</a>`)}
        ${row('Phone', data.phone || '—')}
        ${row('Service', data.service || '—')}
      </table>

      ${data.message ? `
        <h2 style="font-size: 16px; margin: 28px 0 12px; color: #0B1F3A;">Message</h2>
        <div style="background: #f9fafb; border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.7; color: #374151;">
          ${data.message}
        </div>` : ''}

      <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
        <a href="mailto:${data.email}" style="background:#0B1F3A; color:#fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 600;">
          Reply to ${data.name} →
        </a>
      </div>
    </div>
  </div>`
}

// ─── Helper: table row ─────────────────────────────────────────────────────────
function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding: 8px 12px 8px 0; color: #6b7280; white-space: nowrap; vertical-align: top; width: 130px;">${label}</td>
      <td style="padding: 8px 0; font-weight: 500; border-bottom: 1px solid #f3f4f6;">${value}</td>
    </tr>`
}

// ─── Route handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { formType, ...data } = body

    const isQualify = formType === 'qualify'

    const subject = isQualify
      ? `[${data.qualified === 'YES' ? '✅ Qualified' : '❌ Not Qualified'}] ${data.name} — ${data.business || data.email}`
      : `[Contact Form] ${data.name} — ${data.service || 'General inquiry'}`

    const html = isQualify ? qualifyEmailHtml(data) : contactEmailHtml(data)

    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      cc: CC,
      replyTo: data.email,
      subject,
      html,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('API error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
