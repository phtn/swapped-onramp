/**
 * PostMessage type definitions for iframe communication.
 * All types are readonly for immutability.
 */

/**
 * PostMessage event types sent from widget to parent.
 */
export type WidgetMessageType =
  | 'swapped:ready'
  | 'swapped:order:created'
  | 'swapped:order:status_changed'
  | 'swapped:order:completed'
  | 'swapped:order:failed'
  | 'swapped:order:cancelled'
  | 'swapped:error'

/**
 * Base message structure.
 */
export interface BaseWidgetMessage {
  readonly type: WidgetMessageType
  readonly timestamp?: number
}

/**
 * Ready message from widget.
 */
export interface WidgetReadyMessage extends BaseWidgetMessage {
  readonly type: 'swapped:ready'
}

/**
 * Order created message from widget.
 */
export interface WidgetOrderCreatedMessage extends BaseWidgetMessage {
  readonly type: 'swapped:order:created'
  readonly data: {
    readonly orderId: string
    readonly order: unknown
  }
}

/**
 * Order status changed message from widget.
 */
export interface WidgetOrderStatusChangedMessage extends BaseWidgetMessage {
  readonly type: 'swapped:order:status_changed'
  readonly data: {
    readonly orderId: string
    readonly status: string
    readonly previousStatus: string
    readonly order: unknown
  }
}

/**
 * Order completed message from widget.
 */
export interface WidgetOrderCompletedMessage extends BaseWidgetMessage {
  readonly type: 'swapped:order:completed'
  readonly data: {
    readonly orderId: string
    readonly order: unknown
  }
}

/**
 * Order failed message from widget.
 */
export interface WidgetOrderFailedMessage extends BaseWidgetMessage {
  readonly type: 'swapped:order:failed'
  readonly data: {
    readonly orderId: string
    readonly order: unknown
    readonly error?: string
  }
}

/**
 * Order cancelled message from widget.
 */
export interface WidgetOrderCancelledMessage extends BaseWidgetMessage {
  readonly type: 'swapped:order:cancelled'
  readonly data: {
    readonly orderId: string
    readonly order: unknown
  }
}

/**
 * Error message from widget.
 */
export interface WidgetErrorMessage extends BaseWidgetMessage {
  readonly type: 'swapped:error'
  readonly data: {
    readonly error: string
    readonly code?: string
    readonly details?: unknown
  }
}

/**
 * Union type of all widget messages.
 */
export type WidgetMessage =
  | WidgetReadyMessage
  | WidgetOrderCreatedMessage
  | WidgetOrderStatusChangedMessage
  | WidgetOrderCompletedMessage
  | WidgetOrderFailedMessage
  | WidgetOrderCancelledMessage
  | WidgetErrorMessage

/**
 * Message sent from parent to widget.
 */
export interface ParentToWidgetMessage {
  readonly type: string
  readonly data?: unknown
}
