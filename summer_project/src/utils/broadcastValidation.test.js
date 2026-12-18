import { describe, expect, it } from 'vitest'
import { validateBroadcast } from './broadcastValidation'

const valid = {
  broadcastName: 'December sale',
  recipient: 'Everyone',
  selectedTID: 3,
  fromName: 'news@example.com',
}

describe('validateBroadcast', () => {
  it('accepts a complete broadcast', () => {
    expect(validateBroadcast(valid)).toBeNull()
  })

  it('rejects the default or empty name', () => {
    expect(validateBroadcast({ ...valid, broadcastName: 'Name of Broadcast' })).toBe('Give the broadcast a name.')
    expect(validateBroadcast({ ...valid, broadcastName: '  ' })).toBe('Give the broadcast a name.')
  })

  it('requires a From email', () => {
    expect(validateBroadcast({ ...valid, fromName: '' })).toBe('Fill in the From email.')
  })

  it('requires a recipient', () => {
    expect(validateBroadcast({ ...valid, recipient: null })).toBe('Choose who should receive this broadcast.')
  })

  it('requires a template', () => {
    expect(validateBroadcast({ ...valid, selectedTID: undefined })).toBe('Choose a template on the Content step.')
  })
})
