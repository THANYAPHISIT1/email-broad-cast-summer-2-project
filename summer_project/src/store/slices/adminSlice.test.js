import { beforeEach, describe, expect, it, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'

vi.mock('../../utils/api', () => ({
  apiClient: { get: vi.fn(), put: vi.fn() },
}))

const { apiClient } = await import('../../utils/api')
const {
  default: adminReducer,
  fetchProfile,
  updateProfile,
  findOwnAdmin,
  buildProfileUpdate,
} = await import('./adminSlice')

const makeStore = (user = { AID: 7 }) =>
  configureStore({
    reducer: { admin: adminReducer, auth: () => ({ user }) },
  })

describe('findOwnAdmin', () => {
  it('picks the signed-in admin out of a list of every admin', () => {
    const admins = [{ AID: 1 }, { AID: 7, AEmail: 'me@example.com' }]
    expect(findOwnAdmin(admins, 7)).toEqual({ AID: 7, AEmail: 'me@example.com' })
  })

  it('matches when the token holds the id as a string', () => {
    expect(findOwnAdmin([{ AID: 7 }], '7')).toEqual({ AID: 7 })
  })

  it('returns null when the admin is not in the list', () => {
    expect(findOwnAdmin([{ AID: 1 }], 7)).toBeNull()
    expect(findOwnAdmin(undefined, 7)).toBeNull()
  })
})

describe('buildProfileUpdate', () => {
  it('always sends the email so the backend does not clear it', () => {
    expect(buildProfileUpdate({ AEmail: ' me@example.com ', APassword: '' })).toEqual({ AEmail: 'me@example.com' })
  })

  it('sends the password only when one was typed', () => {
    expect(buildProfileUpdate({ AEmail: 'me@example.com', APassword: 'Abc123!x' })).toEqual({
      AEmail: 'me@example.com',
      APassword: 'Abc123!x',
    })
  })
})

describe('profile thunks', () => {
  beforeEach(() => {
    apiClient.get.mockReset()
    apiClient.put.mockReset()
  })

  it('loads the signed-in admin', async () => {
    apiClient.get.mockResolvedValue({ data: { admin: [{ AID: 3 }, { AID: 7, AUsername: 'me', AEmail: 'me@example.com' }] } })
    const store = makeStore()
    await store.dispatch(fetchProfile())
    expect(apiClient.get).toHaveBeenCalledWith('/admins')
    expect(store.getState().admin.profile).toEqual({ AID: 7, AUsername: 'me', AEmail: 'me@example.com' })
  })

  it('reports an error when the admin is missing from the response', async () => {
    apiClient.get.mockResolvedValue({ data: { admin: [{ AID: 3 }] } })
    const store = makeStore()
    await store.dispatch(fetchProfile())
    expect(store.getState().admin.profile).toBeNull()
    expect(store.getState().admin.error).toBe('Could not find your account.')
  })

  it('saves to the signed-in admin and keeps the new email', async () => {
    apiClient.get.mockResolvedValue({ data: { admin: [{ AID: 7, AEmail: 'old@example.com' }] } })
    apiClient.put.mockResolvedValue({ data: {} })
    const store = makeStore()
    await store.dispatch(fetchProfile())
    await store.dispatch(updateProfile({ AEmail: 'new@example.com', APassword: '' }))
    expect(apiClient.put).toHaveBeenCalledWith('/admin/7', { AEmail: 'new@example.com' })
    expect(store.getState().admin.profile.AEmail).toBe('new@example.com')
    expect(store.getState().admin.saved).toBe(true)
  })

  it('shows the server message when saving fails', async () => {
    apiClient.put.mockRejectedValue({ response: { data: { message: 'Update failed' } } })
    const store = makeStore()
    await store.dispatch(updateProfile({ AEmail: 'me@example.com' }))
    expect(store.getState().admin.error).toBe('Update failed')
    expect(store.getState().admin.saving).toBe(false)
  })

  it('does not call the API without a signed-in admin', async () => {
    const store = makeStore(null)
    await store.dispatch(updateProfile({ AEmail: 'me@example.com' }))
    expect(apiClient.put).not.toHaveBeenCalled()
    expect(store.getState().admin.error).toBe('Please log in again.')
  })
})
