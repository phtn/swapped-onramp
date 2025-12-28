import { test, expect } from 'bun:test'
import {
  SwappedPostMessageError,
} from '../src/errors/index.js'
import {
  isValidOrigin,
  isValidWidgetMessage,
  mapMessageTypeToEventType,
} from '../src/utils/postmessage.js'
import { ALLOWED_ORIGINS } from '../src/constants/defaults.js'

test('isValidOrigin returns true for allowed origins', () => {
  for (const origin of ALLOWED_ORIGINS) {
    expect(isValidOrigin(origin)).toBe(true)
  }
})

test('isValidOrigin returns false for disallowed origins', () => {
  expect(isValidOrigin('https://evil.com')).toBe(false)
  expect(isValidOrigin('https://example.com')).toBe(false)
  expect(isValidOrigin('')).toBe(false)
})

test('isValidWidgetMessage returns true for valid message', () => {
  const message = {
    type: 'swapped:ready',
    timestamp: Date.now(),
  }
  expect(isValidWidgetMessage(message)).toBe(true)
})

test('isValidWidgetMessage returns false for invalid message types', () => {
  expect(isValidWidgetMessage({ type: 'invalid' })).toBe(false)
  expect(isValidWidgetMessage({ type: 'ready' })).toBe(false)
  expect(isValidWidgetMessage({})).toBe(false)
  expect(isValidWidgetMessage(null)).toBe(false)
  expect(isValidWidgetMessage(undefined)).toBe(false)
})

test('mapMessageTypeToEventType maps swapped:ready correctly', () => {
  expect(mapMessageTypeToEventType('swapped:ready')).toBe('ready')
})

test('mapMessageTypeToEventType maps order events correctly', () => {
  expect(mapMessageTypeToEventType('swapped:order:created')).toBe('order:created')
  expect(mapMessageTypeToEventType('swapped:order:status_changed')).toBe('order:status_changed')
  expect(mapMessageTypeToEventType('swapped:order:completed')).toBe('order:completed')
  expect(mapMessageTypeToEventType('swapped:order:failed')).toBe('order:failed')
  expect(mapMessageTypeToEventType('swapped:order:cancelled')).toBe('order:cancelled')
})

test('mapMessageTypeToEventType maps error correctly', () => {
  expect(mapMessageTypeToEventType('swapped:error')).toBe('error')
})
