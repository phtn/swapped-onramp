/**
 * Swapped On-ramp SDK
 * Main entry point for the Swapped.com on-ramp widget SDK.
 */

// Widget factory and interface
export { createWidget, type SwappedWidget } from './widget.js'

// Configuration and widget types
export type {
  SwappedWidgetConfig,
  WidgetState,
  Environment,
  ThemeConfig,
} from './types/widget.js'

// Event types
export type {
  WidgetEventType,
  WidgetEvent,
  WidgetEventHandler,
  WidgetReadyEvent,
  OrderCreatedEvent,
  OrderStatusChangedEvent,
  OrderCompletedEvent,
  OrderFailedEvent,
  OrderCancelledEvent,
  WidgetErrorEvent,
} from './types/events.js'

// Order types
export type {
  Order,
  OrderStatus,
  PaymentMethod,
} from './types/order.js'

// Currency types
export type {
  CryptocurrencySymbol,
  FiatCurrencyCode,
  Currency,
  Cryptocurrency,
  FiatCurrency,
} from './types/currency.js'

// Message types (for advanced usage)
export type {
  WidgetMessage,
  WidgetMessageType,
  ParentToWidgetMessage,
} from './types/messages.js'

// Error classes
export {
  SwappedError,
  SwappedWidgetError,
  SwappedValidationError,
  SwappedPostMessageError,
  SwappedInitializationError,
} from './errors/index.js'
