/**
 * Base error class for all Swapped SDK errors.
 * Matches the pattern from swapped-commerce-sdk.
 */
export class SwappedError extends Error {
  readonly code: string
  readonly details?: unknown

  constructor(message: string, code: string, details?: unknown) {
    super(message)
    this.name = 'SwappedError'
    this.code = code
    this.details = details

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, SwappedError)
    }
  }
}

/**
 * Error thrown when widget-related operations fail.
 */
export class SwappedWidgetError extends SwappedError {
  constructor(message: string, details?: unknown) {
    super(message, 'WIDGET_ERROR', details)
    this.name = 'SwappedWidgetError'
  }
}

/**
 * Error thrown when validation fails.
 */
export class SwappedValidationError extends SwappedError {
  constructor(message: string, details?: unknown) {
    super(message, 'VALIDATION_ERROR', details)
    this.name = 'SwappedValidationError'
  }
}

/**
 * Error thrown when PostMessage communication fails or is invalid.
 */
export class SwappedPostMessageError extends SwappedError {
  constructor(message: string, details?: unknown) {
    super(message, 'POST_MESSAGE_ERROR', details)
    this.name = 'SwappedPostMessageError'
  }
}

/**
 * Error thrown when iframe initialization fails.
 */
export class SwappedInitializationError extends SwappedError {
  constructor(message: string, details?: unknown) {
    super(message, 'INITIALIZATION_ERROR', details)
    this.name = 'SwappedInitializationError'
  }
}
