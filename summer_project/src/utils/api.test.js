import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')

const storage = {}
vi.stubGlobal('localStorage', {
  getItem: (key) => storage[key] ?? null,
  setItem: (key, value) => { storage[key] = value },
  removeItem: (key) => { delete storage[key] },
})

const { apiClient, attachToken, handleResponseError, setUnauthorizedHandler } = await import('./api')

describe('apiClient', () => {
  it('uses the base URL from the environment', () => {
    expect(apiClient.defaults.baseURL).toBe('https://api.example.com')
  })
})

describe('attachToken', () => {
  afterEach(() => { delete storage.token })

  it('adds the Bearer token when there is one', () => {
    storage.token = 'abc'
    expect(attachToken({ headers: {} }).headers.Authorization).toBe('Bearer abc')
  })

  it('leaves the headers alone without a token', () => {
    expect(attachToken({ headers: {} }).headers.Authorization).toBeUndefined()
  })
})

describe('handleResponseError', () => {
  const onUnauthorized = vi.fn()
  beforeEach(() => {
    onUnauthorized.mockReset()
    setUnauthorizedHandler(onUnauthorized)
  })

  const error = (status, url) => ({ response: { status }, config: { url } })

  it('logs out on a 401 from an API call', async () => {
    await expect(handleResponseError(error(401, '/customers'))).rejects.toBeTruthy()
    expect(onUnauthorized).toHaveBeenCalledTimes(1)
  })

  it('does not log out when the login itself is refused', async () => {
    await expect(handleResponseError(error(401, '/login'))).rejects.toBeTruthy()
    expect(onUnauthorized).not.toHaveBeenCalled()
  })

  it('does not log out on other errors', async () => {
    await expect(handleResponseError(error(500, '/customers'))).rejects.toBeTruthy()
    expect(onUnauthorized).not.toHaveBeenCalled()
  })
})
