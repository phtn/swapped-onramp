import { test, expect } from 'bun:test'
import {
  getWidgetUrl,
  isValidEnvironment,
  normalizeEnvironment,
} from '../src/utils/environment.js'

test('getWidgetUrl returns production URL by default', () => {
  const url = getWidgetUrl()
  expect(url).toBe('https://widget.swapped.com')
})

test('getWidgetUrl returns sandbox URL for sandbox environment', () => {
  const url = getWidgetUrl('sandbox')
  expect(url).toBe('https://widget-sandbox.swapped.com')
})

test('getWidgetUrl returns production URL for production environment', () => {
  const url = getWidgetUrl('production')
  expect(url).toBe('https://widget.swapped.com')
})

test('isValidEnvironment returns true for valid environments', () => {
  expect(isValidEnvironment('sandbox')).toBe(true)
  expect(isValidEnvironment('production')).toBe(true)
})

test('isValidEnvironment returns false for invalid environments', () => {
  expect(isValidEnvironment('invalid')).toBe(false)
  expect(isValidEnvironment('test')).toBe(false)
  expect(isValidEnvironment('')).toBe(false)
})

test('normalizeEnvironment returns environment if valid', () => {
  expect(normalizeEnvironment('sandbox')).toBe('sandbox')
  expect(normalizeEnvironment('production')).toBe('production')
})

test('normalizeEnvironment returns production default for invalid values', () => {
  expect(normalizeEnvironment('invalid')).toBe('production')
  expect(normalizeEnvironment(undefined)).toBe('production')
  expect(normalizeEnvironment('')).toBe('production')
})
