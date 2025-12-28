/**
 * URL building utilities for widget embedding.
 */

import type { SwappedWidgetConfig } from '../types/widget.js'
import { getWidgetUrl } from './environment.js'

/**
 * Build widget URL with query parameters from configuration.
 *
 * @param config - Widget configuration
 * @returns The complete widget URL with query parameters
 */
export function buildWidgetUrl(config: Readonly<SwappedWidgetConfig>): string {
  const baseUrl = config.widgetUrl || getWidgetUrl(config.environment)
  const url = new URL(baseUrl)

  // Add API key
  url.searchParams.set('apiKey', config.apiKey)

  // Add default crypto currency if provided
  if (config.defaultCryptoCurrency) {
    url.searchParams.set('cryptoCurrency', config.defaultCryptoCurrency)
  }

  // Add default fiat currency if provided
  if (config.defaultFiatCurrency) {
    url.searchParams.set('fiatCurrency', config.defaultFiatCurrency)
  }

  // Add default amount if provided
  if (config.defaultAmount) {
    url.searchParams.set('amount', config.defaultAmount)
  }

  // Add payment methods if provided
  if (config.paymentMethods && config.paymentMethods.length > 0) {
    url.searchParams.set('paymentMethods', config.paymentMethods.join(','))
  }

  // Add theme configuration if provided
  if (config.theme) {
    if (config.theme.primaryColor) {
      url.searchParams.set('theme.primaryColor', config.theme.primaryColor)
    }
    if (config.theme.borderRadius) {
      url.searchParams.set('theme.borderRadius', config.theme.borderRadius)
    }
    if (config.theme.fontFamily) {
      url.searchParams.set('theme.fontFamily', config.theme.fontFamily)
    }
    if (config.theme.mode) {
      url.searchParams.set('theme.mode', config.theme.mode)
    }
  }

  return url.toString()
}
