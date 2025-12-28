import { test, expect } from 'bun:test'
import { buildWidgetUrl } from '../src/utils/url.js'
import type { SwappedWidgetConfig } from '../src/types/widget.js'

test('buildWidgetUrl includes API key', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
  }
  const url = buildWidgetUrl(config)
  expect(url).toContain('apiKey=test-key')
})

test('buildWidgetUrl uses production URL by default', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
  }
  const url = buildWidgetUrl(config)
  expect(url).toStartWith('https://widget.swapped.com')
})

test('buildWidgetUrl uses sandbox URL for sandbox environment', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
    environment: 'sandbox',
  }
  const url = buildWidgetUrl(config)
  expect(url).toStartWith('https://widget-sandbox.swapped.com')
})

test('buildWidgetUrl includes defaultCryptoCurrency if provided', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
    defaultCryptoCurrency: 'BTC',
  }
  const url = buildWidgetUrl(config)
  expect(url).toContain('cryptoCurrency=BTC')
})

test('buildWidgetUrl includes defaultFiatCurrency if provided', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
    defaultFiatCurrency: 'USD',
  }
  const url = buildWidgetUrl(config)
  expect(url).toContain('fiatCurrency=USD')
})

test('buildWidgetUrl includes defaultAmount if provided', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
    defaultAmount: '100',
  }
  const url = buildWidgetUrl(config)
  expect(url).toContain('amount=100')
})

test('buildWidgetUrl includes paymentMethods if provided', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
    paymentMethods: ['card', 'bank'],
  }
  const url = buildWidgetUrl(config)
  const urlObj = new URL(url)
  expect(urlObj.searchParams.get('paymentMethods')).toBe('card,bank')
})

test('buildWidgetUrl includes theme configuration if provided', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
    theme: {
      primaryColor: '#FF0000',
      borderRadius: '8px',
      fontFamily: 'Arial',
      mode: 'dark',
    },
  }
  const url = buildWidgetUrl(config)
  expect(url).toContain('theme.primaryColor=%23FF0000')
  expect(url).toContain('theme.borderRadius=8px')
  expect(url).toContain('theme.fontFamily=Arial')
  expect(url).toContain('theme.mode=dark')
})

test('buildWidgetUrl uses custom widgetUrl if provided', () => {
  const config: SwappedWidgetConfig = {
    apiKey: 'test-key',
    container: '#test',
    widgetUrl: 'https://custom-widget.example.com',
  }
  const url = buildWidgetUrl(config)
  expect(url).toStartWith('https://custom-widget.example.com')
})
