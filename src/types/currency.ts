/**
 * Currency-related type definitions.
 * All types are readonly for immutability.
 */

/**
 * Supported cryptocurrency symbols.
 */
export type CryptocurrencySymbol =
  | 'BTC'
  | 'ETH'
  | 'USDT'
  | 'USDC'
  | 'BNB'
  | 'SOL'
  | 'XRP'
  | 'ADA'
  | 'DOGE'
  | 'MATIC'
  | 'DOT'
  | 'AVAX'
  | 'LINK'
  | 'LTC'
  | 'BCH'

/**
 * Supported fiat currency codes (ISO 4217).
 */
export type FiatCurrencyCode =
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'CAD'
  | 'AUD'
  | 'CHF'
  | 'CNY'
  | 'INR'
  | 'BRL'
  | 'KRW'
  | 'MXN'
  | 'SGD'
  | 'HKD'
  | 'NZD'
  | 'SEK'
  | 'NOK'
  | 'DKK'
  | 'PLN'
  | 'ZAR'

/**
 * Currency information.
 */
export interface Currency {
  readonly symbol: string
  readonly name: string
  readonly type: 'crypto' | 'fiat'
}

/**
 * Cryptocurrency with blockchain information.
 */
export interface Cryptocurrency extends Currency {
  readonly type: 'crypto'
  readonly blockchain?: string
  readonly decimals?: number
}

/**
 * Fiat currency information.
 */
export interface FiatCurrency extends Currency {
  readonly type: 'fiat'
  readonly code: FiatCurrencyCode
}
