// Form submission helper.
//
// If VITE_FORM_ENDPOINT is set (e.g. a Formspree endpoint like
// https://formspree.io/f/xxxxxxx), data is POSTed there as JSON.
// Otherwise it falls back to opening the user's mail client with a
// pre-filled message to CONTACT_EMAIL.

export const CONTACT_EMAIL = 'contact@ezrobot.ai'

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

export const hasFormEndpoint = Boolean(FORM_ENDPOINT)

const openMailClient = (subject, data) => {
  const body = Object.entries(data)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n')

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`
}

/**
 * Submit form data.
 * @param {object} data - form fields
 * @param {object} options
 * @param {string} options.subject - email subject (used for mailto fallback and _subject)
 * @returns {Promise<'sent' | 'mailto'>}
 */
export const submitForm = async (data, { subject = 'Website inquiry' } = {}) => {
  if (!FORM_ENDPOINT) {
    openMailClient(subject, data)
    return 'mailto'
  }

  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ ...data, _subject: subject }),
  })

  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`)
  }

  return 'sent'
}
