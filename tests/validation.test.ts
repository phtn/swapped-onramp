import { test, expect } from 'bun:test'
import {
  SwappedValidationError,
} from '../src/errors/index.js'
import {
  validateApiKey,
} from '../src/utils/validation.js'

test('validateApiKey throws for empty string', () => {
  expect(() => validateApiKey('')).toThrow(SwappedValidationError)
})

test('validateApiKey throws for whitespace-only string', () => {
  expect(() => validateApiKey('   ')).toThrow(SwappedValidationError)
})

test('validateApiKey throws for non-string values', () => {
  expect(() => validateApiKey(null as unknown as string)).toThrow(SwappedValidationError)
  expect(() => validateApiKey(undefined as unknown as string)).toThrow(SwappedValidationError)
})

test('validateApiKey does not throw for valid API key', () => {
  expect(() => validateApiKey('valid-api-key')).not.toThrow()
  expect(() => validateApiKey('test_key_123')).not.toThrow()
})
