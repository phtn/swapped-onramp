/**
 * Widget configuration and state type definitions.
 * All types are readonly for immutability.
 */

import type {
  WidgetEventType,
  WidgetEventHandler,
  WidgetReadyEvent,
  WidgetErrorEvent,
  OrderCreatedEvent,
  OrderStatusChangedEvent,
} from './events.js'
import type { CryptocurrencySymbol, FiatCurrencyCode } from './currency.js'

/**
 * Environment type.
 */
export type Environment = 'sandbox' | 'production'

/**
 * Theme configuration for widget styling.
 */
export interface ThemeConfig {
  readonly primaryColor?: string
  readonly borderRadius?: string
  readonly fontFamily?: string
  readonly mode?: 'light' | 'dark' | 'auto'
}

/**
 * Widget configuration options.
 */
export interface SwappedWidgetConfig {
  readonly apiKey: string
  readonly container: string | HTMLElement
  readonly environment?: Environment
  readonly widgetUrl?: string

  // Widget customization
  readonly defaultCryptoCurrency?: CryptocurrencySymbol
  readonly defaultFiatCurrency?: FiatCurrencyCode
  readonly defaultAmount?: string
  readonly theme?: Readonly<ThemeConfig>
  readonly paymentMethods?: readonly string[]

  // Callbacks (deprecated in favor of event handlers, but kept for compatibility)
  readonly onReady?: () => void
  readonly onError?: (error: unknown) => void
  readonly onOrderCreated?: (event: OrderCreatedEvent) => void
  readonly onOrderStatusChanged?: (event: OrderStatusChangedEvent) => void
}

/**
 * Internal widget state (not exposed to users).
 * Note: This is mutable internally for state management, but readonly in the public API.
 */
export interface WidgetState {
  isMounted: boolean
  iframe: HTMLIFrameElement | null
  container: HTMLElement | null
  config: Readonly<SwappedWidgetConfig>
  eventHandlers: Map<WidgetEventType, Set<WidgetEventHandler<WidgetEventType>>>
  postMessageHandler: ((event: MessageEvent) => void) | null
}
