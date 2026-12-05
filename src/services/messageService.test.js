import test from 'node:test'
import assert from 'node:assert/strict'
import { submitNote, validateNoteInput } from './messageService.js'

test('validateNoteInput rejects empty and overlong inputs', () => {
  assert.equal(validateNoteInput({ message: '   ' }).ok, false)
  assert.equal(validateNoteInput({ message: 'a'.repeat(2001) }).ok, false)
  assert.equal(validateNoteInput({ name: 'n'.repeat(81), message: 'hi' }).ok, false)
  assert.deepEqual(validateNoteInput({ name: '  Praneeth ', message: ' Hello! ' }), {
    ok: true,
    cleanName: 'Praneeth',
    cleanMessage: 'Hello!',
  })
})

test('submitNote blocks honeypot spam before calling fetch', async () => {
  let called = false
  const res = await submitNote({
    message: 'Legit text',
    website: 'https://spam.example',
    apiUrl: 'https://formspree.io/f/test123',
    fetchImpl: async () => {
      called = true
      return new Response('{}', { status: 200 })
    },
  })
  assert.equal(res.ok, false)
  assert.equal(res.kind, 'validation')
  assert.equal(called, false)
})

test('submitNote reports unconfigured state honestly when VITE_MESSAGE_API_URL is absent', async () => {
  const res = await submitNote({ message: 'Hello', apiUrl: '' })
  assert.equal(res.ok, false)
  assert.equal(res.kind, 'unconfigured')
})

test('submitNote submits JSON with Accept header to Formspree and handles success & errors', async () => {
  let capturedHeaders = null
  let capturedBody = null

  const okRes = await submitNote({
    name: 'Praneeth',
    message: 'Counting down to Dec 10!',
    apiUrl: 'https://formspree.io/f/test123',
    fetchImpl: async (_url, init) => {
      capturedHeaders = init.headers
      capturedBody = JSON.parse(init.body)
      return new Response(JSON.stringify({ ok: true, next: '/thanks' }), { status: 200 })
    },
  })

  assert.equal(okRes.ok, true)
  assert.equal(okRes.delivered, true)
  assert.equal(capturedHeaders.Accept, 'application/json')
  assert.equal(capturedHeaders['Content-Type'], 'application/json')
  assert.equal(capturedBody.name, 'Praneeth')
  assert.equal(capturedBody.message, 'Counting down to Dec 10!')
  assert.match(capturedBody._subject, /Our Year, Our Little Universe/)
  assert.equal(capturedBody._gotcha, '')

  const errRes = await submitNote({
    message: 'Test Formspree error',
    apiUrl: 'https://formspree.io/f/test123',
    fetchImpl: async () =>
      new Response(
        JSON.stringify({ errors: [{ message: 'Form submission failed' }] }),
        { status: 422 }
      ),
  })
  assert.equal(errRes.ok, false)
  assert.equal(errRes.kind, 'server')
  assert.equal(errRes.error, 'Form submission failed')
})
