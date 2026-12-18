import { describe, expect, it } from 'vitest'
import { toLocalSqlDate, formatDateOnly } from './date'

describe('toLocalSqlDate', () => {
  it('keeps the local day for an early-morning time', () => {
    // 03:30 local time used to turn into the day before via toISOString()
    expect(toLocalSqlDate(new Date(2026, 11, 18, 3, 30))).toBe('2026-12-18')
  })

  it('pads month and day', () => {
    expect(toLocalSqlDate(new Date(2026, 0, 5, 12, 0))).toBe('2026-01-05')
  })
})

describe('formatDateOnly', () => {
  it('formats as dd/mm/yyyy', () => {
    expect(formatDateOnly(new Date(2026, 6, 9))).toBe('09/07/2026')
  })
})
