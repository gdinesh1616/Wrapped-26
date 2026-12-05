import { createRateLimiter } from './rateLimit.js'

const RESEND_ENDPOINT = 'https://api.resend.com/emails'
const MAX_BODY_CHARS = 16384
const MAX_NAME_LENGTH = 80
const MAX_MESSAGE_LENGTH = 2000

const DEFAULT_ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]

function parseAllowedOrigins(rawValue) {
  if (!rawValue || typeof rawValue !== 'string') {
    return DEFAULT_ALLOWED_ORIGINS
  }
  const parsed = rawValue
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)

  return parsed.length > 0 ? parsed : DEFAULT_ALLOWED_ORIGINS
}

function normalizeOrigin(origin) {
  return typeof origin === 'string' ? origin.trim().replace(/\/+$/, '') : ''
}

function buildCorsHeaders(origin) {
  if (!origin) return {}
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function jsonResponse(body, status, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  })
}

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function extractClientIp(request) {
  const cfIp = request.headers.get('CF-Connecting-IP')
  if (cfIp) return cfIp.trim()

  const forwarded = request.headers.get('X-Forwarded-For')
  if (forwarded) return forwarded.split(',')[0].trim()

  return 'anonymous'
}

export function createWorkerHandler({
  fetchImpl = fetch,
  rateLimiter = createRateLimiter(),
  nowFn = () => Date.now(),
} = {}) {
  return async function handleRequest(request, env = {}) {
    const url = new URL(request.url)
    const allowedOrigins = parseAllowedOrigins(env.ALLOWED_ORIGINS)
    const requestOrigin = normalizeOrigin(request.headers.get('Origin'))
    const originAllowed = Boolean(requestOrigin && allowedOrigins.includes(requestOrigin))

    // Enforce exact route
    if (url.pathname !== '/api/message') {
      return jsonResponse(
        { ok: false, error: 'Not found.' },
        404,
        originAllowed ? buildCorsHeaders(requestOrigin) : {}
      )
    }

    // Strict origin / CORS enforcement
    if (!originAllowed) {
      return jsonResponse({ ok: false, error: 'Origin not allowed.' }, 403)
    }

    const corsHeaders = buildCorsHeaders(requestOrigin)

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      })
    }

    // Enforce POST method only
    if (request.method !== 'POST') {
      return jsonResponse(
        { ok: false, error: 'Method not allowed.' },
        405,
        {
          ...corsHeaders,
          Allow: 'POST, OPTIONS',
        }
      )
    }

    // Validate Content-Type
    const contentType = request.headers.get('Content-Type') || ''
    if (!contentType.toLowerCase().includes('application/json')) {
      return jsonResponse(
        { ok: false, error: 'Content-Type must be application/json.' },
        415,
        corsHeaders
      )
    }

    // Read & guard payload size before JSON parsing
    let rawBody
    try {
      rawBody = await request.text()
    } catch {
      return jsonResponse(
        { ok: false, error: 'Unable to read request body.' },
        400,
        corsHeaders
      )
    }

    if (rawBody.length > MAX_BODY_CHARS) {
      return jsonResponse(
        { ok: false, error: 'Request payload is too large.' },
        413,
        corsHeaders
      )
    }

    let payload
    try {
      payload = JSON.parse(rawBody)
    } catch {
      return jsonResponse(
        { ok: false, error: 'Invalid JSON request body.' },
        400,
        corsHeaders
      )
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return jsonResponse(
        { ok: false, error: 'Invalid request payload.' },
        400,
        corsHeaders
      )
    }

    // Basic honeypot spam trap
    if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
      return jsonResponse(
        { ok: false, error: 'Unable to process request.' },
        400,
        corsHeaders
      )
    }

    // Validate optional name
    let cleanName = ''
    if (payload.name !== undefined && payload.name !== null) {
      if (typeof payload.name !== 'string') {
        return jsonResponse(
          { ok: false, error: 'Name must be text.' },
          400,
          corsHeaders
        )
      }
      cleanName = payload.name.trim()
      if (cleanName.length > MAX_NAME_LENGTH) {
        return jsonResponse(
          { ok: false, error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.` },
          400,
          corsHeaders
        )
      }
    }

    // Validate required message
    if (typeof payload.message !== 'string') {
      return jsonResponse(
        { ok: false, error: 'Please write a message before sending.' },
        400,
        corsHeaders
      )
    }

    const cleanMessage = payload.message.trim()
    if (!cleanMessage) {
      return jsonResponse(
        { ok: false, error: 'Please write a message before sending.' },
        400,
        corsHeaders
      )
    }

    if (cleanMessage.length > MAX_MESSAGE_LENGTH) {
      return jsonResponse(
        { ok: false, error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` },
        400,
        corsHeaders
      )
    }

    // Rate limiting check per client IP
    const clientIp = extractClientIp(request)
    const rateResult = await rateLimiter(clientIp, env, nowFn())
    if (!rateResult.allowed) {
      return jsonResponse(
        {
          ok: false,
          error: 'Too many notes sent recently. Please wait a few minutes and try again.',
        },
        429,
        {
          ...corsHeaders,
          'Retry-After': String(rateResult.retryAfterSeconds),
        }
      )
    }

    // Ensure Worker email secrets are configured
    const resendApiKey = env.RESEND_API_KEY
    const toEmail = env.TO_EMAIL
    const fromEmail = env.FROM_EMAIL

    if (!resendApiKey || !toEmail || !fromEmail) {
      return jsonResponse(
        { ok: false, error: 'Message delivery service is not configured yet.' },
        503,
        corsHeaders
      )
    }

    const submittedAt = new Date(nowFn()).toISOString()
    const senderDisplay = cleanName || 'Not provided'
    const subject = 'A new note from Our Year, Our Little Universe ♡'

    const textBody = [
      'You received a new note from your anniversary Wrapped.',
      '',
      `From: ${senderDisplay}`,
      `Sent at (UTC): ${submittedAt}`,
      '',
      'Message:',
      cleanMessage,
    ].join('\n')

    const htmlBody = [
      '<div style="font-family: Georgia, serif; color: #101B35; max-width: 560px; margin: 0 auto; padding: 24px; background: #FFF9F2; border: 1px solid #F7C9D8; border-radius: 16px;">',
      '<h2 style="margin: 0 0 12px; color: #173C60;">A note from Our Year, Our Little Universe</h2>',
      `<p style="margin: 4px 0; font-family: sans-serif; font-size: 14px;"><strong>From:</strong> ${escapeHtml(senderDisplay)}</p>`,
      `<p style="margin: 4px 0 16px; font-family: sans-serif; font-size: 12px; color: #52637A;"><strong>Sent at (UTC):</strong> ${escapeHtml(submittedAt)}</p>`,
      `<div style="background: #FFFFFF; border: 1px solid #FCE8EF; border-radius: 12px; padding: 16px; font-family: sans-serif; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</div>`,
      '</div>',
    ].join('')

    try {
      const resendResponse = await fetchImpl(RESEND_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject,
          text: textBody,
          html: htmlBody,
        }),
      })

      if (!resendResponse.ok) {
        // Log coarse status only; never log message text or credentials
        console.error('Resend API rejected message delivery:', resendResponse.status)
        return jsonResponse(
          { ok: false, error: 'Unable to send your note right now. Please try again soon.' },
          502,
          corsHeaders
        )
      }

      return jsonResponse(
        {
          ok: true,
          delivered: true,
          timestamp: submittedAt,
        },
        200,
        corsHeaders
      )
    } catch {
      console.error('Network failure while contacting Resend API')
      return jsonResponse(
        { ok: false, error: 'Unable to send your note right now. Please try again soon.' },
        502,
        corsHeaders
      )
    }
  }
}

export default {
  fetch: createWorkerHandler(),
}
