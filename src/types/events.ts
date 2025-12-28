/**
 * Event type definitions for widget events.
 * All types are readonly for immutability.
 */

import type { Order, OrderStatus } from './order.js'

/**
 * Widget event type names.
 */
export type WidgetEventType =
  | 'ready'
  | 'order:created'
  | 'order:status_changed'
  | 'order:completed'
  | 'order:failed'
  | 'order:cancelled'
  | 'error'

/**
 * Base event interface.
 */
export interface BaseWidgetEvent {
  readonly type: WidgetEventType
  readonly timestamp: number
}

/**
 * Widget ready event.
 */
export interface WidgetReadyEvent extends BaseWidgetEvent {
  readonly type: 'ready'
}

/**
 * Order created event.
 */
export interface OrderCreatedEvent extends BaseWidgetEvent {
  readonly type: 'order:created'
  readonly orderId: string
  readonly order: Readonly<Order>
}

/**
 * Order status changed event.
 */
export interface OrderStatusChangedEvent extends BaseWidgetEvent {
  readonly type: 'order:status_changed'
  readonly orderId: string
  readonly status: OrderStatus
  readonly previousStatus: OrderStatus
  readonly order: Readonly<Order>
}

/**
 * Order completed event.
 */
export interface OrderCompletedEvent extends BaseWidgetEvent {
  readonly type: 'order:completed'
  readonly orderId: string
  readonly order: Readonly<Order>
}

/**
 * Order failed event.
 */
export interface OrderFailedEvent extends BaseWidgetEvent {
  readonly type: 'order:failed'
  readonly orderId: string
  readonly order: Readonly<Order>
  readonly error?: string
}

/**
 * Order cancelled event.
 */
export interface OrderCancelledEvent extends BaseWidgetEvent {
  readonly type: 'order:cancelled'
  readonly orderId: string
  readonly order: Readonly<Order>
}

/**
 * Widget error event.
 */
export interface WidgetErrorEvent extends BaseWidgetEvent {
  readonly type: 'error'
  readonly error: string
  readonly code?: string
  readonly details?: unknown
}

/**
 * Union type of all widget events.
 */
export type WidgetEvent =
  | WidgetReadyEvent
  | OrderCreatedEvent
  | OrderStatusChangedEvent
  | OrderCompletedEvent
  | OrderFailedEvent
  | OrderCancelledEvent
  | WidgetErrorEvent

/**
 * Event handler function type.
 */
export type WidgetEventHandler<T extends WidgetEventType> = (
  event: Extract<WidgetEvent, { type: T }>
) => void
