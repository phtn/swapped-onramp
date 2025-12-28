import { test, expect } from 'bun:test'
import {
  SwappedError,
  SwappedWidgetError,
  SwappedValidationError,
  SwappedPostMessageError,
  SwappedInitializationError,
} from '../src/errors/index.js'

test('SwappedError creates error with code and details', () => {
  const error = new SwappedError('Test error', 'TEST_CODE', { foo: 'bar' })
  
  expect(error.message).toBe('Test error')
  expect(error.code).toBe('TEST_CODE')
  expect(error.details).toEqual({ foo: 'bar' })
  expect(error.name).toBe('SwappedError')
  expect(error).toBeInstanceOf(Error)
})

test('SwappedWidgetError extends SwappedError with correct code', () => {
  const error = new SwappedWidgetError('Widget error', { detail: 'test' })
  
  expect(error.message).toBe('Widget error')
  expect(error.code).toBe('WIDGET_ERROR')
  expect(error.name).toBe('SwappedWidgetError')
  expect(error).toBeInstanceOf(SwappedError)
})

test('SwappedValidationError extends SwappedError with correct code', () => {
  const error = new SwappedValidationError('Validation error')
  
  expect(error.message).toBe('Validation error')
  expect(error.code).toBe('VALIDATION_ERROR')
  expect(error.name).toBe('SwappedValidationError')
  expect(error).toBeInstanceOf(SwappedError)
})

test('SwappedPostMessageError extends SwappedError with correct code', () => {
  const error = new SwappedPostMessageError('PostMessage error')
  
  expect(error.message).toBe('PostMessage error')
  expect(error.code).toBe('POST_MESSAGE_ERROR')
  expect(error.name).toBe('SwappedPostMessageError')
  expect(error).toBeInstanceOf(SwappedError)
})

test('SwappedInitializationError extends SwappedError with correct code', () => {
  const error = new SwappedInitializationError('Init error')
  
  expect(error.message).toBe('Init error')
  expect(error.code).toBe('INITIALIZATION_ERROR')
  expect(error.name).toBe('SwappedInitializationError')
  expect(error).toBeInstanceOf(SwappedError)
})
