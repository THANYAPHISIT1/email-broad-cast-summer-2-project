import { describe, expect, it } from 'vitest'
import { validateProfileForm } from './profileValidator'

describe('validateProfileForm', () => {
  it('accepts a new email with no password change', () => {
    expect(validateProfileForm({ AEmail: 'me@example.com', APassword: '', confirmPassword: '' })).toBe('')
  })

  it('rejects an empty or invalid email', () => {
    expect(validateProfileForm({ AEmail: '  ' })).toBe('Please enter a valid email address')
    expect(validateProfileForm({ AEmail: 'not-an-email' })).toBe('Please enter a valid email address')
  })

  it('applies the sign-up password rules to a new password', () => {
    expect(validateProfileForm({ AEmail: 'me@example.com', APassword: 'short', confirmPassword: 'short' }))
      .toBe('Password must be at least 8 characters long.')
  })

  it('needs the two passwords to match', () => {
    expect(validateProfileForm({ AEmail: 'me@example.com', APassword: 'Abc123!x', confirmPassword: 'Abc123!y' }))
      .toBe('The two passwords do not match.')
  })

  it('treats a filled confirm box alone as a password change', () => {
    expect(validateProfileForm({ AEmail: 'me@example.com', APassword: '', confirmPassword: 'Abc123!x' }))
      .toBe('Password must be at least 8 characters long.')
  })

  it('accepts a matching strong password', () => {
    expect(validateProfileForm({ AEmail: 'me@example.com', APassword: 'Abc123!x', confirmPassword: 'Abc123!x' })).toBe('')
  })
})
