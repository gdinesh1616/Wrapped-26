export const MAX_NAME_LENGTH = 80
export const MAX_MESSAGE_LENGTH = 2000
const DEFAULT_TIMEOUT_MS = 15000

/**
 * Validates note fields before sending to Formspree.
 */
export function validateNoteInput({ name = '', message = '' }) {
  const cleanName = typeof name === 'string' ? name.trim() : ''
  const cleanMessage = typeof message === 'string' ? message.trim() : ''

  if (!cleanMessage) {
    return {
      ok: false,
      error: 'Please write a little message before sending.',
    }
  }

  if (cleanMessage.length > MAX_MESSAGE_LENGTH) {
    return {
      ok: false,
      error: `Please keep your note under ${MAX_MESSAGE_LENGTH} characters.`,
    }
  }

  if (cleanName.length > MAX_NAME_LENGTH) {
    return {
      ok: false,
      error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.`,
    }
  }

  return {
    ok: true,
    cleanName,
    cleanMessage,
  }
}

/**
 * Submits a note to the configured Formspree endpoint (`VITE_MESSAGE_API_URL`).
 * Distinguishes confirmed submission (`response.ok && data?.ok === true`) from failure.
 */
export async function submitNote({
  name = '',
  message = '',
  website = '',
  apiUrl,
  fetchImpl = fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS,
} = {}) {
  // Drop honeypot spam locally without wasting form quota
  if (typeof website === 'string' && website.trim().length > 0) {
    return {
      ok: false,
      kind: 'validation',
      error: 'Unable to send this submission.',
    }
  }

  const validation = validateNoteInput({ name, message })
  if (!validation.ok) {
    return {
      ok: false,
      kind: 'validation',
      error: validation.error,
    }
  }

  const configuredEndpoint =
    apiUrl !== undefined
      ? apiUrl
      : typeof import.meta !== 'undefined' && import.meta.env
        ? import.meta.env.VITE_MESSAGE_API_URL
        : ''

  const endpoint = typeof configuredEndpoint === 'string' ? configuredEndpoint.trim() : ''

  if (!endpoint) {
    return {
      ok: false,
      kind: 'unconfigured',
      error:
        'Formspree endpoint (VITE_MESSAGE_API_URL) is not configured yet. Add your Formspree URL in .env to enable note delivery.',
    }
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timerId = controller
    ? setTimeout(() => controller.abort(), timeoutMs)
    : null

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: validation.cleanName || 'Not provided',
        message: validation.cleanMessage,
        _subject: 'A new note from Our Year, Our Little Universe ♡',
        _gotcha: '',
      }),
      signal: controller?.signal,
    })

    let data = null
    try {
      data = await response.json()
    } catch {
      data = null
    }

    if (!response.ok || data?.ok !== true) {
      const formspreeError =
        data?.errors?.[0]?.message || data?.error || null

      return {
        ok: false,
        kind: response.status === 429 ? 'rateLimit' : 'server',
        error:
          formspreeError ||
          'Something went wrong while sending your note. Please try again in a moment.',
      }
    }

    return {
      ok: true,
      delivered: true,
    }
  } catch (err) {
    return {
      ok: false,
      kind: err?.name === 'AbortError' ? 'timeout' : 'network',
      error:
        err?.name === 'AbortError'
          ? 'Sending took a little too long. Please check your connection and try again.'
          : 'Could not reach Formspree right now. Please try again shortly.',
    }
  } finally {
    if (timerId !== null) {
      clearTimeout(timerId)
    }
  }
}
