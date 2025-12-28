/**
 * Validation utility functions.
 */

import { SwappedValidationError } from '../errors/errors.js'
import type { SwappedWidgetConfig } from '../types/widget.js'
import { normalizeEnvironment } from './environment.js'

/**
 * Validate API key format.
 *
 * @param apiKey - The API key to validate
 * @throws SwappedValidationError if API key is invalid
 */
export function validateApiKey(apiKey: string): void {
  if (!apiKey || typeof apiKey !== 'string' || apiKey.trim().length === 0) {
    throw new SwappedValidationError('API key is required and must be a non-empty string')
  }
}

/**
 * Validate container selector or element.
 *
 * @param container - Container selector string or HTMLElement
 * @returns The validated HTMLElement
 * @throws SwappedValidationError if container is invalid
 */
export function validateContainer(container: string | HTMLElement): HTMLElement {
  if (typeof container === 'string') {
    const element = document.querySelector(container)
    if (!element) {
      throw new SwappedValidationError(`Container element not found: ${container}`)
    }
    if (!(element instanceof HTMLElement)) {
      throw new SwappedValidationError(`Container must be an HTMLElement, got: ${typeof element}`)
    }
    return element
  }

  if (!(container instanceof HTMLElement)) {
    throw new SwappedValidationError(
      `Container must be a string selector or HTMLElement, got: ${typeof container}`
    )
  }

  return container
}

/**
 * Validate widget configuration.
 *
 * @param config - The configuration to validate
 * @throws SwappedValidationError if configuration is invalid
 */
export function validateConfig(config: Partial<SwappedWidgetConfig>): void {
  if (!config || typeof config !== 'object') {
    throw new SwappedValidationError('Configuration must be an object')
  }

  if (config.apiKey !== undefined) {
    validateApiKey(config.apiKey)
  }

  if (config.container !== undefined) {
    validateContainer(config.container)
  }

  if (config.defaultAmount !== undefined) {
    const amount = config.defaultAmount
    if (typeof amount !== 'string' || amount.trim().length === 0) {
      throw new SwappedValidationError('defaultAmount must be a non-empty string')
    }
    // Basic numeric validation (should be a valid number string)
    if (isNaN(Number(amount))) {
      throw new SwappedValidationError('defaultAmount must be a valid number string')
    }
  }
}

/**
 * Normalize and validate full widget configuration.
 *
 * @param config - The configuration to normalize and validate
 * @returns Normalized and validated configuration
 * @throws SwappedValidationError if configuration is invalid
 */
export function normalizeConfig(config: SwappedWidgetConfig): SwappedWidgetConfig {
  validateConfig(config)

  return {
    ...config,
    environment: normalizeEnvironment(config.environment),
  } as SwappedWidgetConfig
}
