/**
 * Swapped On-ramp Widget
 * Main widget implementation for embedding the Swapped.com on-ramp iframe.
 */

import { SwappedWidgetError, SwappedInitializationError } from './errors/index.js'
import { validateContainer, normalizeConfig } from './utils/validation.js'
import { buildWidgetUrl } from './utils/url.js'
import { parseWidgetMessage, mapMessageTypeToEventType } from './utils/postmessage.js'
import type {
  SwappedWidgetConfig,
  WidgetState,
  WidgetEventType,
  WidgetEvent,
  WidgetEventHandler,
} from './types/index.js'
import type {
  WidgetReadyEvent,
  OrderCreatedEvent,
  OrderStatusChangedEvent,
  OrderCompletedEvent,
  OrderFailedEvent,
  OrderCancelledEvent,
  WidgetErrorEvent,
} from './types/events.js'
import type { Order } from './types/order.js'

/**
 * Swapped Widget interface.
 * Provides methods for managing the on-ramp widget iframe.
 */
export interface SwappedWidget {
  /** Mount the widget iframe to the container */
  mount(): void

  /** Unmount the widget iframe (keeps handlers) */
  unmount(): void

  /** Destroy the widget and clean up all resources */
  destroy(): void

  /** Register an event handler */
  on<T extends WidgetEventType>(event: T, handler: WidgetEventHandler<T>): void

  /** Unregister an event handler */
  off<T extends WidgetEventType>(event: T, handler: WidgetEventHandler<T>): void

  /** Update widget configuration */
  updateConfig(config: Partial<SwappedWidgetConfig>): void

  /** Check if widget is currently mounted */
  readonly isMounted: boolean

  /** Get current widget configuration */
  readonly config: Readonly<SwappedWidgetConfig>
}

/**
 * Internal widget implementation class.
 * Not exposed to users - only the interface is exposed.
 */
class WidgetImpl implements SwappedWidget {
  private state: WidgetState
  private boundPostMessageHandler: ((event: MessageEvent) => void) | null = null

  constructor(config: SwappedWidgetConfig) {
    const normalizedConfig = normalizeConfig(config)
    const container = validateContainer(normalizedConfig.container)

    this.state = {
      isMounted: false,
      iframe: null,
      container,
      config: normalizedConfig,
      eventHandlers: new Map(),
      postMessageHandler: null,
    }

    this.boundPostMessageHandler = this.handlePostMessage.bind(this)
  }

  get isMounted(): boolean {
    return this.state.isMounted
  }

  get config(): Readonly<SwappedWidgetConfig> {
    return this.state.config
  }

  mount(): void {
    if (this.state.isMounted) {
      return
    }

    if (!this.state.container) {
      throw new SwappedInitializationError('Container element is not available')
    }

    try {
      // Create iframe element
      const iframe = document.createElement('iframe')
      const widgetUrl = buildWidgetUrl(this.state.config)

      iframe.src = widgetUrl
      iframe.style.width = '100%'
      iframe.style.height = '100%'
      iframe.style.border = 'none'
      iframe.setAttribute('frameborder', '0')
      iframe.setAttribute('scrolling', 'no')
      iframe.setAttribute('allow', 'payment')

      // Add iframe to container
      this.state.container.appendChild(iframe)

      // Set up postMessage listener
      window.addEventListener('message', this.boundPostMessageHandler!)

      // Update state (mutable update for internal state management)
      this.state.isMounted = true
      this.state.iframe = iframe
      this.state.postMessageHandler = this.boundPostMessageHandler

      // Call onReady callback if provided (for backward compatibility)
      if (this.state.config.onReady) {
        this.state.config.onReady()
      }
    } catch (error) {
      throw new SwappedInitializationError(
        `Failed to mount widget: ${error instanceof Error ? error.message : String(error)}`,
        { error, config: this.state.config }
      )
    }
  }

  unmount(): void {
    if (!this.state.isMounted || !this.state.iframe || !this.state.container) {
      return
    }

    try {
      // Remove iframe from DOM
      this.state.container.removeChild(this.state.iframe)

      // Remove postMessage listener
      if (this.boundPostMessageHandler) {
        window.removeEventListener('message', this.boundPostMessageHandler)
      }

      // Update state (mutable update for internal state management)
      this.state.isMounted = false
      this.state.iframe = null
      this.state.postMessageHandler = null
    } catch (error) {
      throw new SwappedWidgetError(
        `Failed to unmount widget: ${error instanceof Error ? error.message : String(error)}`,
        { error }
      )
    }
  }

  destroy(): void {
    // Unmount if mounted
    if (this.state.isMounted) {
      this.unmount()
    }

    // Clear all event handlers
    this.state.eventHandlers.clear()

    // Clear state
    this.state.container = null
    this.state.iframe = null
    this.state.postMessageHandler = null

    this.boundPostMessageHandler = null
  }

  on<T extends WidgetEventType>(event: T, handler: WidgetEventHandler<T>): void {
    const handlers = this.state.eventHandlers.get(event) || new Set()
    handlers.add(handler as unknown as WidgetEventHandler<WidgetEventType>)
    this.state.eventHandlers.set(event, handlers)
  }

  off<T extends WidgetEventType>(event: T, handler: WidgetEventHandler<T>): void {
    const handlers = this.state.eventHandlers.get(event)
    if (handlers) {
      handlers.delete(handler as unknown as WidgetEventHandler<WidgetEventType>)
      if (handlers.size === 0) {
        this.state.eventHandlers.delete(event)
      }
    }
  }

  updateConfig(config: Partial<SwappedWidgetConfig>): void {
    try {
      const updatedConfig = {
        ...this.state.config,
        ...config,
      } as SwappedWidgetConfig

      const normalizedConfig = normalizeConfig(updatedConfig)

      // If container changed, validate it
      if (config.container !== undefined) {
        validateContainer(normalizedConfig.container)
      }

      this.state.config = normalizedConfig

      // If widget is mounted and config changed significantly, remount
      if (this.state.isMounted && (config.widgetUrl || config.apiKey || config.environment)) {
        this.unmount()
        this.mount()
      }
    } catch (error) {
      throw new SwappedWidgetError(
        `Failed to update config: ${error instanceof Error ? error.message : String(error)}`,
        { error, config }
      )
    }
  }

  private handlePostMessage(event: MessageEvent): void {
    try {
      const message = parseWidgetMessage(event)
      const eventType = mapMessageTypeToEventType(message.type)

      if (!eventType) {
        return // Unknown message type, ignore
      }

      // Convert message to event
      const widgetEvent = this.convertMessageToEvent(message, eventType)

      if (widgetEvent) {
        // Emit event to registered handlers
        this.emitEvent(widgetEvent)

        // Also call legacy callbacks for backward compatibility
        this.handleLegacyCallbacks(widgetEvent)
      }
    } catch (error) {
      // Emit error event
      const errorEvent: WidgetErrorEvent = {
        type: 'error',
        timestamp: Date.now(),
        error: error instanceof Error ? error.message : String(error),
        code: error instanceof Error && 'code' in error ? String(error.code) : undefined,
        details: error,
      }
      this.emitEvent(errorEvent)

      // Call legacy onError callback
      if (this.state.config.onError) {
        this.state.config.onError(error)
      }
    }
  }

  private convertMessageToEvent(
    message: unknown,
    eventType: string
  ): WidgetEvent | null {
    const timestamp = Date.now()

    switch (eventType) {
      case 'ready': {
        return {
          type: 'ready',
          timestamp,
        } as WidgetReadyEvent
      }

      case 'order:created': {
        const msg = message as { data?: { orderId?: string; order?: unknown } }
        if (!msg.data?.orderId) {
          return null
        }
        return {
          type: 'order:created',
          timestamp,
          orderId: msg.data.orderId,
          order: msg.data.order as Order,
        } as OrderCreatedEvent
      }

      case 'order:status_changed': {
        const msg = message as {
          data?: {
            orderId?: string
            status?: string
            previousStatus?: string
            order?: unknown
          }
        }
        if (!msg.data?.orderId || !msg.data?.status) {
          return null
        }
        return {
          type: 'order:status_changed',
          timestamp,
          orderId: msg.data.orderId,
          status: msg.data.status as string,
          previousStatus: (msg.data.previousStatus || 'pending') as string,
          order: msg.data.order as Order,
        } as OrderStatusChangedEvent
      }

      case 'order:completed': {
        const msg = message as { data?: { orderId?: string; order?: unknown } }
        if (!msg.data?.orderId) {
          return null
        }
        return {
          type: 'order:completed',
          timestamp,
          orderId: msg.data.orderId,
          order: msg.data.order as Order,
        } as OrderCompletedEvent
      }

      case 'order:failed': {
        const msg = message as {
          data?: { orderId?: string; order?: unknown; error?: string }
        }
        if (!msg.data?.orderId) {
          return null
        }
        return {
          type: 'order:failed',
          timestamp,
          orderId: msg.data.orderId,
          order: msg.data.order as Order,
          error: msg.data.error,
        } as OrderFailedEvent
      }

      case 'order:cancelled': {
        const msg = message as { data?: { orderId?: string; order?: unknown } }
        if (!msg.data?.orderId) {
          return null
        }
        return {
          type: 'order:cancelled',
          timestamp,
          orderId: msg.data.orderId,
          order: msg.data.order as Order,
        } as OrderCancelledEvent
      }

      case 'error': {
        const msg = message as {
          data?: { error?: string; code?: string; details?: unknown }
        }
        return {
          type: 'error',
          timestamp,
          error: msg.data?.error || 'Unknown error',
          code: msg.data?.code,
          details: msg.data?.details,
        } as WidgetErrorEvent
      }

      default:
        return null
    }
  }

  private emitEvent(event: WidgetEvent): void {
    const handlers = this.state.eventHandlers.get(event.type)
    if (handlers) {
      handlers.forEach((handler) => {
        try {
          handler(event as Extract<WidgetEvent, { type: typeof event.type }>)
        } catch (error) {
          // Error in user's handler - log but don't throw
          console.error(`Error in widget event handler for ${event.type}:`, error)
        }
      })
    }
  }

  private handleLegacyCallbacks(event: WidgetEvent): void {
    switch (event.type) {
      case 'ready':
        // Already handled in mount()
        break

      case 'order:created':
        if (this.state.config.onOrderCreated) {
          this.state.config.onOrderCreated(event as OrderCreatedEvent)
        }
        break

      case 'order:status_changed':
        if (this.state.config.onOrderStatusChanged) {
          this.state.config.onOrderStatusChanged(event as OrderStatusChangedEvent)
        }
        break

      case 'error':
        if (this.state.config.onError) {
          this.state.config.onError(event)
        }
        break

      default:
        // Other events don't have legacy callbacks
        break
    }
  }
}

/**
 * Create a new Swapped on-ramp widget instance.
 *
 * @param config - Widget configuration options
 * @returns A new SwappedWidget instance
 * @throws SwappedValidationError if configuration is invalid
 * @throws SwappedInitializationError if widget cannot be initialized
 *
 * @example
 * ```typescript
 * const widget = createWidget({
 *   apiKey: 'your-api-key',
 *   container: '#widget-container',
 *   environment: 'sandbox',
 * })
 *
 * widget.on('order:completed', (event) => {
 *   console.log('Order completed:', event.order)
 * })
 *
 * widget.mount()
 * ```
 */
export function createWidget(config: SwappedWidgetConfig): SwappedWidget {
  return new WidgetImpl(config)
}
