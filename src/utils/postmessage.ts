/**
 * PostMessage utility functions for iframe communication.
 */

import { SwappedPostMessageError } from '../errors/errors.js'
import { ALLOWED_ORIGINS } from '../constants/defaults.js'
import type { WidgetMessage, WidgetMessageType } from '../types/messages.js'

/**
 * Validate PostMessage origin against allowed origins.
 *
 * @param origin - The origin to validate
 * @returns True if origin is allowed, false otherwise
 */
export function isValidOrigin(origin: string): boolean {
  return ALLOWED_ORIGINS.includes(origin as (typeof ALLOWED_ORIGINS)[number])
}

/**
 * Validate that a message is a valid widget message.
 *
 * @param message - The message data to validate
 * @returns True if message is valid, false otherwise
 */
export function isValidWidgetMessage(message: unknown): message is WidgetMessage {
  if (!message || typeof message !== 'object') {
    return false
  }

  const msg = message as Record<string, unknown>

  // Must have type field
  if (!msg.type || typeof msg.type !== 'string') {
    return false
  }

  // Type must start with 'swapped:'
  if (!msg.type.startsWith('swapped:')) {
    return false
  }

  return true
}

/**
 * Parse and validate a PostMessage event.
 *
 * @param event - The MessageEvent from postMessage
 * @returns The parsed and validated widget message
 * @throws SwappedPostMessageError if message is invalid
 */
export function parseWidgetMessage(event: MessageEvent): WidgetMessage {
  // Validate origin
  if (!isValidOrigin(event.origin)) {
    throw new SwappedPostMessageError(`Invalid message origin: ${event.origin}`, {
      origin: event.origin,
      allowedOrigins: ALLOWED_ORIGINS,
    })
  }

  // Validate message structure
  if (!isValidWidgetMessage(event.data)) {
    throw new SwappedPostMessageError('Invalid widget message format', {
      data: event.data,
    })
  }

  return event.data
}

/**
 * Map widget message type to internal event type.
 *
 * @param messageType - The widget message type
 * @returns The corresponding event type or null if no mapping
 */
export function mapMessageTypeToEventType(messageType: WidgetMessageType): string | null {
  const mapping: Record<WidgetMessageType, string> = {
    'swapped:ready': 'ready',
    'swapped:order:created': 'order:created',
    'swapped:order:status_changed': 'order:status_changed',
    'swapped:order:completed': 'order:completed',
    'swapped:order:failed': 'order:failed',
    'swapped:order:cancelled': 'order:cancelled',
    'swapped:error': 'error',
  }

  return mapping[messageType] || null
}
