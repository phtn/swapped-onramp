/**
 * Default configuration values for the Swapped on-ramp widget.
 */

/** Default environment */
export const DEFAULT_ENVIRONMENT = 'production' as const

/** Default widget base URLs */
export const WIDGET_URLS = {
  production: 'https://widget.swapped.com',
  sandbox: 'https://widget-sandbox.swapped.com',
} as const

/** Default iframe attributes */
export const DEFAULT_IFRAME_ATTRIBUTES = {
  frameborder: '0',
  scrolling: 'no',
  allow: 'payment',
} as const

/** PostMessage origin validation - allowed origins for widget messages */
export const ALLOWED_ORIGINS = [
  'https://widget.swapped.com',
  'https://widget-sandbox.swapped.com',
] as const

/** Event type constants */
export const EVENT_TYPES = {
  READY: 'ready',
  ORDER_CREATED: 'order:created',
  ORDER_STATUS_CHANGED: 'order:status_changed',
  ORDER_COMPLETED: 'order:completed',
  ORDER_FAILED: 'order:failed',
  ORDER_CANCELLED: 'order:cancelled',
  ERROR: 'error',
} as const
