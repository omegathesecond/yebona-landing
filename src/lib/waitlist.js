// Preserve malformed input for the API to reject; never strip arbitrary characters.
export function waitlistPhone(prefix, phone) {
  return prefix ? `${prefix}${phone.replace(/^0+/, '')}` : phone
}

export function waitlistResponseError(status, data) {
  if (status === 400 && typeof data?.error === 'string' && data.error) return data.error
  return "We couldn't add you to the waitlist. Please try again."
}
