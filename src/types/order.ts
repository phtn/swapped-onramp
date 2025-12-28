/**
 * Order-related type definitions.
 * All types are readonly for immutability.
 */

/**
 * Order status types.
 */
export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'cancelled'
  | 'expired'

/**
 * Payment method identifier.
 */
export type PaymentMethod = string

/**
 * Order information from the widget.
 */
export interface Order {
  readonly id: string
  readonly status: OrderStatus
  readonly cryptoCurrency: string
  readonly fiatCurrency: string
  readonly cryptoAmount: string
  readonly fiatAmount: string
  readonly paymentMethod: PaymentMethod
  readonly walletAddress: string
  readonly createdAt: string
  readonly updatedAt: string
  readonly depositAddress?: string
  readonly transactionHash?: string
  readonly metadata?: Readonly<Record<string, unknown>>
}
