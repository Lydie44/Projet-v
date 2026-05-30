export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
export const apiTimeout = Number(import.meta.env.VITE_API_TIMEOUT || 10000)

export async function apiFetch(path: string, options: RequestInit = {}) {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), apiTimeout)

  const response = await fetch(`${apiBaseUrl}/${path.replace(/^\//, '')}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    signal: controller.signal,
    ...options
  })

  window.clearTimeout(timeoutId)

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`)
  }

  return response.json()
}
