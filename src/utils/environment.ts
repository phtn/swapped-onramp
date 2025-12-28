/**
 * Environment utility functions.
 */

import type { Environment } from '../types/widget.js'
import { DEFAULT_ENVIRONMENT } from '../constants/defaults.js'

/**
 * Get the base widget URL for the given environment.
 *
 * @param environment - The environment ('sandbox' or 'production')
 * @returns The widget URL for the environment
 */
export function getWidgetUrl(environment: Environment = DEFAULT_ENVIRONMENT): string {
  const urls = {
    production: 'https://widget.swapped.com',
    sandbox: 'https://widget-sandbox.swapped.com',
  } as const

  return urls[environment]
}

/**
 * Validate that an environment value is valid.
 *
 * @param environment - The environment value to validate
 * @returns True if valid, false otherwise
 */
export function isValidEnvironment(environment: string): environment is Environment {
  return environment === 'sandbox' || environment === 'production'
}

/**
 * Normalize environment value to a valid Environment type.
 *
 * @param environment - The environment value (may be undefined or invalid)
 * @returns Valid environment value, defaults to 'production'
 */
export function normalizeEnvironment(environment?: string): Environment {
  if (environment && isValidEnvironment(environment)) {
    return environment
  }
  return DEFAULT_ENVIRONMENT
}
