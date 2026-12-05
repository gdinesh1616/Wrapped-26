import test from 'node:test'
import assert from 'node:assert/strict'
import { createWorkerHandler } from '../src/index.js'
import { createRateLimiter } from '../src/rateLimit.js'

const BASE_ENV = {
  RESEND_API_KEY: 're_test_dummy_key',
  TO_EMAIL: 'recipient@example.com',
  FROM_EMAIL: 'Wrapped Notes <notes@example.com>',
  ALLOWED_ORIGINS: 'https://example.github.io,http://localhost:5173',
  RATE_LIMIT_MAX: '5',
  RATE_LIMIT_WINDOW_MS: '600000',
}

function makeRequest({
  method = 'POST',
  url = 'https://worker.example.dev/api/message',
  origin = 'http://localhost:5173',
  contentType = 'application/json',
  body,
  ip = '203.0.113.10',
} = {}) {
  const headers = new Headers()
  if (origin !== null) headers.set('Origin', origin)
  if (contentType !== null) headers.set('Content-Type', contentType)
  if (ip !== null) headers.set('CF-Connecting-IP', ip)

  return new Request(url, {
    method,
    headers,
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  })
}

test('valid message sends email via Resend and escapes HTML safely', async () => {
  let capturedUrl = null
  let capturedInit = null

  const handler = createWorkerHandler({
    nowFn: () => Date.UTC(2026, 11, 5, 10, 30, 0),
    rateLimiter: createRateLimiter(),
    fetchImpl: async (url, init) => {
      capturedUrl = url
      capturedInit = init
      return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 })
    },
  })

  const response = await handler(
    makeRequest({
      body: {
        name: 'Praneeth <script>',
        message: 'Hello! Can wait for 10 Dec <b>2026</b>.',
      },
    }),
    BASE_ENV
  )

  assert.equal(response.status, 200)
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), 'http://localhost:5173')

  const data = await response.json()
  assert.equal(data.ok, true)
  assert.equal(data.delivered, true)
  assert.equal(data.timestamp, '2026-12-05T10:30:00.000Z')

  assert.equal(capturedUrl, 'https://api.resend.com/emails')
  assert.equal(capturedInit.headers.Authorization, 'Bearer re_test_dummy_key')

  const resendPayload = JSON.parse(capturedInit.body)
  assert.equal(resendPayload.from, BASE_ENV.FROM_EMAIL)
  assert.deepEqual(resendPayload.to, [BASE_ENV.TO_EMAIL])
  assert.match(resendPayload.subject, /Our Year, Our Little Universe/)
  assert.match(resendPayload.text, /From: Praneeth <script>/)
  assert.match(resendPayload.html, /&lt;script&gt;/)
  assert.match(resendPayload.html, /&lt;b&gt;2026&lt;\/b&gt;/)
  assert.equal(resendPayload.html.includes('<script>'), false)
})

test('valid message without optional name succeeds', async () => {
  const handler = createWorkerHandler({
    rateLimiter: createRateLimiter(),
    fetchImpl: async () => new Response(JSON.stringify({ id: 'email_456' }), { status: 200 }),
  })

  const response = await handler(
    makeRequest({
      origin: 'https://example.github.io',
      body: { message: 'Thinking of you today.' },
    }),
    BASE_ENV
  )

  assert.equal(response.status, 200)
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), 'https://example.github.io')
})

test('empty or whitespace message is rejected with 400 and does not call Resend', async () => {
  let called = false
  const handler = createWorkerHandler({
    rateLimiter: createRateLimiter(),
    fetchImpl: async () => {
      called = true
      return new Response('{}', { status: 200 })
    },
  })

  const res = await handler(makeRequest({ body: { name: 'Test', message: '   \n\t  ' } }), BASE_ENV)
  assert.equal(res.status, 400)
  assert.equal(called, false)
})

test('overlong message or overlong name is rejected with 400', async () => {
  let called = false
  const handler = createWorkerHandler({
    rateLimiter: createRateLimiter(),
    fetchImpl: async () => {
      called = true
      return new Response('{}', { status: 200 })
    },
  })

  const longMessageRes = await handler(
    makeRequest({ body: { message: 'a'.repeat(2001) } }),
    BASE_ENV
  )
  assert.equal(longMessageRes.status, 400)

  const longNameRes = await handler(
    makeRequest({ body: { name: 'n'.repeat(81), message: 'Valid note' } }),
    BASE_ENV
  )
  assert.equal(longNameRes.status, 400)
  assert.equal(called, false)
})

test('invalid JSON and non-object JSON return 400', async () => {
  const handler = createWorkerHandler({ rateLimiter: createRateLimiter() })

  const badJsonRes = await handler(makeRequest({ body: '{broken json' }), BASE_ENV)
  assert.equal(badJsonRes.status, 400)

  const arrayJsonRes = await handler(makeRequest({ body: '["array"]' }), BASE_ENV)
  assert.equal(arrayJsonRes.status, 400)
})

test('wrong or missing origin is rejected with 403', async () => {
  const handler = createWorkerHandler({ rateLimiter: createRateLimiter() })

  const wrongOriginRes = await handler(
    makeRequest({
      origin: 'https://evil-site.example.com',
      body: { message: 'Hello' },
    }),
    BASE_ENV
  )
  assert.equal(wrongOriginRes.status, 403)
  assert.equal(wrongOriginRes.headers.get('Access-Control-Allow-Origin'), null)

  const missingOriginRes = await handler(
    makeRequest({
      origin: null,
      body: { message: 'Hello' },
    }),
    BASE_ENV
  )
  assert.equal(missingOriginRes.status, 403)

  const preflightWrongOrigin = await handler(
    makeRequest({
      method: 'OPTIONS',
      origin: 'https://evil-site.example.com',
      contentType: null,
    }),
    BASE_ENV
  )
  assert.equal(preflightWrongOrigin.status, 403)
})

test('OPTIONS preflight succeeds for allowed origin', async () => {
  const handler = createWorkerHandler({ rateLimiter: createRateLimiter() })
  const res = await handler(
    makeRequest({
      method: 'OPTIONS',
      origin: 'http://localhost:5173',
      contentType: null,
    }),
    BASE_ENV
  )
  assert.equal(res.status, 204)
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), 'http://localhost:5173')
  assert.match(res.headers.get('Access-Control-Allow-Methods'), /POST/)
})

test('unsupported method returns 405 and unknown route returns 404', async () => {
  const handler = createWorkerHandler({ rateLimiter: createRateLimiter() })

  const getRes = await handler(
    makeRequest({ method: 'GET', contentType: null }),
    BASE_ENV
  )
  assert.equal(getRes.status, 405)
  assert.equal(getRes.headers.get('Allow'), 'POST, OPTIONS')

  const notFoundRes = await handler(
    makeRequest({ url: 'https://worker.example.dev/api/unknown', body: { message: 'hi' } }),
    BASE_ENV
  )
  assert.equal(notFoundRes.status, 404)
})

test('rate limiter blocks excess requests from same IP with 429', async () => {
  let currentTime = 1_700_000_000_000
  const handler = createWorkerHandler({
    nowFn: () => currentTime,
    rateLimiter: createRateLimiter(),
    fetchImpl: async () => new Response(JSON.stringify({ id: 'ok' }), { status: 200 }),
  })

  for (let i = 0; i < 5; i += 1) {
    const res = await handler(
      makeRequest({ ip: '198.51.100.1', body: { message: `Note ${i}` } }),
      BASE_ENV
    )
    assert.equal(res.status, 200)
  }

  const limitedRes = await handler(
    makeRequest({ ip: '198.51.100.1', body: { message: 'Note 6' } }),
    BASE_ENV
  )
  assert.equal(limitedRes.status, 429)
  assert.ok(Number(limitedRes.headers.get('Retry-After')) > 0)

  // Separate IP remains unaffected
  const otherIpRes = await handler(
    makeRequest({ ip: '198.51.100.2', body: { message: 'Separate IP note' } }),
    BASE_ENV
  )
  assert.equal(otherIpRes.status, 200)
})

test('Resend failure returns 502 and never claims email delivery', async () => {
  const handler = createWorkerHandler({
    rateLimiter: createRateLimiter(),
    fetchImpl: async () => new Response('Upstream error', { status: 500 }),
  })

  const res = await handler(
    makeRequest({ body: { message: 'Test upstream failure' } }),
    BASE_ENV
  )
  assert.equal(res.status, 502)
  const data = await res.json()
  assert.equal(data.ok, false)
  assert.equal(data.delivered, undefined)
})

test('network exception contacting Resend returns 502', async () => {
  const handler = createWorkerHandler({
    rateLimiter: createRateLimiter(),
    fetchImpl: async () => {
      throw new Error('Network down')
    },
  })

  const res = await handler(
    makeRequest({ body: { message: 'Test network failure' } }),
    BASE_ENV
  )
  assert.equal(res.status, 502)
})

test('honeypot spam field rejects request without calling Resend', async () => {
  let called = false
  const handler = createWorkerHandler({
    rateLimiter: createRateLimiter(),
    fetchImpl: async () => {
      called = true
      return new Response('{}', { status: 200 })
    },
  })

  const res = await handler(
    makeRequest({ body: { message: 'Legit looking text', website: 'https://spam.example' } }),
    BASE_ENV
  )
  assert.equal(res.status, 400)
  assert.equal(called, false)
})

test('missing Worker email secrets returns generic 503', async () => {
  const handler = createWorkerHandler({ rateLimiter: createRateLimiter() })
  const res = await handler(
    makeRequest({ body: { message: 'Hello' } }),
    { ALLOWED_ORIGINS: 'http://localhost:5173' }
  )
  assert.equal(res.status, 503)
  const data = await res.json()
  assert.equal(data.ok, false)
  assert.equal(JSON.stringify(data).includes('RESEND_API_KEY'), false)
})
