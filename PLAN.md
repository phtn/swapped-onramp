# Swapped On-ramp SDK - Implementation Plan

## Overview
A lightweight, type-safe TypeScript SDK for integrating Swapped.com's crypto on-ramp widget into web applications. Built with functional programming principles, Bun-native optimizations, and comprehensive type coverage - following the same strategy as [swapped-commerce-sdk](https://github.com/phtn/swapped-commerce-sdk).

## Design Principles

- **Type Safety**: Complete TypeScript coverage with zero tolerance for `any` types
- **Functional Architecture**: Pure functions with immutable data structures
- **Performance First**: Minimal allocations and efficient data handling
- **Zero Dependencies**: Uses only browser/Bun built-in APIs
- **Developer Experience**: Intuitive API design with comprehensive error handling
- **Lightweight**: Focus only on on-ramp widget integration (no server-side API client)

## Core Features

### 1. **Iframe Widget Integration**
- Functional factory pattern (`createWidget()`)
- Initialize and embed the Swapped.com on-ramp iframe
- Configuration options (styling, default currencies, amounts)
- Lifecycle management (mount/unmount/cleanup)
- PostMessage communication handler (iframe ↔ parent window)

### 2. **Order Events System**
- Type-safe event listener system for order status updates
- PostMessage-based event communication
- Order status types (pending, processing, completed, failed, etc.)
- Immutable event payloads
- Event handler management (on/off)

### 3. **Type Definitions**
- Widget configuration types
- Order types and statuses
- Currency types (crypto and fiat)
- Event types and payloads
- PostMessage message types
- All types are readonly/immutable

### 4. **Error Handling**
- Typed error classes (matching commerce SDK pattern)
- Comprehensive error handling
- PostMessage origin validation
- Widget initialization error handling

### 5. **Utilities**
- URL builders for widget embedding
- Environment helpers (sandbox vs production)
- PostMessage validation and parsing
- Configuration validation

## SDK Architecture

```
src/
├── index.ts                    # Main entry point, re-exports all public APIs
├── widget.ts                   # Widget factory and core functionality
├── types/
│   ├── widget.ts              # Widget configuration and state types
│   ├── order.ts               # Order-related types and statuses
│   ├── currency.ts            # Currency types (crypto/fiat)
│   ├── events.ts              # Event types and payloads
│   └── messages.ts            # PostMessage types
├── utils/
│   ├── validation.ts          # Validation utilities
│   ├── environment.ts         # Environment helpers
│   ├── postmessage.ts         # PostMessage utilities
│   └── url.ts                 # URL builders
├── errors/
│   └── errors.ts              # Custom error classes
└── constants/
    └── defaults.ts            # Default values and constants
```

## Implementation Details

### 1. Factory Function Pattern (Matching Commerce SDK)

```typescript
import { createWidget, type SwappedWidgetConfig } from 'swapped-onramp-sdk'

const widget = createWidget({
  apiKey: 'your-api-key',
  environment: 'sandbox',
  container: '#widget-container',
  // ... other options
})

// Event handling
widget.on('order:completed', (event) => {
  console.log('Order completed:', event.order)
})

// Cleanup
widget.destroy()
```

### 2. Configuration Interface

```typescript
interface SwappedWidgetConfig {
  apiKey: string
  container: string | HTMLElement
  environment?: 'sandbox' | 'production'
  widgetUrl?: string
  
  // Widget customization
  defaultCryptoCurrency?: string
  defaultFiatCurrency?: string
  defaultAmount?: string
  theme?: ThemeConfig
  paymentMethods?: readonly string[]
  
  // Callbacks
  onReady?: () => void
  onError?: (error: SwappedError) => void
  onOrderCreated?: (event: OrderCreatedEvent) => void
  onOrderStatusChanged?: (event: OrderStatusChangedEvent) => void
}
```

### 3. Widget Interface (Functional API)

```typescript
interface SwappedWidget {
  // Lifecycle
  mount(): void
  unmount(): void
  destroy(): void
  
  // Event management
  on<T extends WidgetEventType>(
    event: T,
    handler: WidgetEventHandler<T>
  ): void
  off<T extends WidgetEventType>(
    event: T,
    handler: WidgetEventHandler<T>
  ): void
  
  // Configuration
  updateConfig(config: Partial<SwappedWidgetConfig>): void
  
  // State
  readonly isMounted: boolean
  readonly config: Readonly<SwappedWidgetConfig>
}
```

### 4. Event Types

```typescript
type WidgetEventType =
  | 'ready'
  | 'order:created'
  | 'order:status_changed'
  | 'order:completed'
  | 'order:failed'
  | 'order:cancelled'
  | 'error'

interface OrderStatusChangedEvent {
  readonly type: 'order:status_changed'
  readonly orderId: string
  readonly status: OrderStatus
  readonly previousStatus: OrderStatus
  readonly order: Readonly<Order>
  readonly timestamp: number
}

type OrderStatus =
  | 'pending'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'cancelled'
  | 'expired'
```

### 5. Type Definitions (All Readonly)

```typescript
interface Order {
  readonly id: string
  readonly status: OrderStatus
  readonly cryptoCurrency: string
  readonly fiatCurrency: string
  readonly cryptoAmount: string
  readonly fiatAmount: string
  readonly paymentMethod: string
  readonly walletAddress: string
  readonly createdAt: string
  readonly updatedAt: string
  // ... other fields
}
```

### 6. Error Classes (Matching Commerce SDK Pattern)

```typescript
class SwappedError extends Error {
  readonly code: string
  readonly details?: unknown
}

class SwappedWidgetError extends SwappedError {}
class SwappedValidationError extends SwappedError {}
class SwappedPostMessageError extends SwappedError {}
```

## Implementation Phases

### Phase 1: Foundation
- [x] Project setup (package.json, tsconfig, structure)
- [ ] Core type definitions (all readonly)
- [ ] Error classes (matching commerce SDK pattern)
- [ ] Environment utilities
- [ ] Constants and defaults

### Phase 2: Widget Core
- [ ] Factory function (`createWidget`)
- [ ] Widget state management (immutable)
- [ ] Iframe creation and mounting
- [ ] Configuration validation
- [ ] Lifecycle management (mount/unmount/destroy)

### Phase 3: PostMessage Communication
- [ ] PostMessage handler setup
- [ ] Message validation and parsing
- [ ] Origin validation (security)
- [ ] Event dispatch system
- [ ] Message sending to iframe

### Phase 4: Event System
- [ ] Type-safe event emitter
- [ ] Event handler registration (on/off)
- [ ] Event payload types
- [ ] Event dispatch logic

### Phase 5: Utilities & Polish
- [ ] URL builders (widget URL with query params)
- [ ] Configuration validation utilities
- [ ] PostMessage utilities
- [ ] JSDoc documentation
- [ ] Example usage code

### Phase 6: Testing
- [ ] Unit tests (utilities, types, validation)
- [ ] Widget tests (iframe mocking with jsdom)
- [ ] PostMessage tests
- [ ] Event system tests
- [ ] Error handling tests

### Phase 7: Build & Distribution
- [ ] Build configuration (Bun)
- [ ] ESM and CJS outputs
- [ ] Type declarations
- [ ] Source maps
- [ ] Package.json exports
- [ ] README with examples (matching commerce SDK style)
- [ ] CHANGELOG

## Testing Strategy

### Unit Tests
- Validation utilities
- URL builders
- PostMessage parsing
- Configuration validation
- Error classes
- Type guards

### Widget Tests (using jsdom)
- Widget creation and initialization
- Iframe mounting/unmounting
- PostMessage handling
- Event emission
- Configuration updates
- Cleanup on destroy

### Test Tools
- Bun test framework
- jsdom for DOM/iframe mocking
- Type testing utilities

## Package Structure

### Entry Point (Single Export)
```json
{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs",
      "browser": "./dist/index.mjs"
    }
  },
  "types": "./dist/index.d.ts"
}
```

### Build Output
```
dist/
├── index.d.ts
├── index.mjs        # ESM (browser/main)
├── index.cjs        # CJS (fallback)
└── index.mjs.map    # Source map
```

## Dependencies

### Production
- **Zero runtime dependencies**
- Uses only browser built-in APIs (postMessage, DOM APIs)

### Development
- `@types/bun` (already present)
- TypeScript ^5
- jsdom (for testing only, dev dependency)

## Documentation Requirements

### README.md (Matching Commerce SDK Style)
- Overview with design principles
- Features list
- Installation instructions
- Quick start example
- Configuration reference
- API reference
- Event handling examples
- Error handling guide
- TypeScript support
- Browser support
- Performance characteristics
- Testing information

### Code Documentation
- JSDoc comments for all public APIs
- Type definitions with descriptions
- Example code in comments
- Parameter descriptions
- Return type documentation

## Security Considerations

- **PostMessage Origin Validation**: Validate all postMessage origins
- **API Key Storage**: Never log or expose API keys
- **XSS Prevention**: Sanitize all user inputs
- **CSP Compliance**: Work with Content Security Policies
- **Iframe Sandbox**: Recommend proper iframe sandbox attributes

## Browser Support

- Modern browsers with iframe and postMessage support
- ES2020+ features (async/await, optional chaining, etc.)
- TypeScript target: ESNext
- No polyfills needed (target modern browsers)

## Performance Characteristics

- **Pure Functions**: No unnecessary object creation
- **Immutable Types**: All data structures are readonly
- **Efficient Event Handling**: Minimal overhead for event listeners
- **Lazy Initialization**: Widget created only when needed
- **Memory Management**: Proper cleanup on destroy

## Bundle Size Goals

- **Target**: < 5 KB gzipped (smaller than commerce SDK since it's widget-only)
- **Zero Dependencies**: No external packages
- **Tree-Shakeable**: Only import what you need
- **Type Definitions**: Included inline

## Differences from Commerce SDK

1. **Browser-only**: No server-side API client (on-ramp uses iframe widget)
2. **Event-driven**: Heavy focus on PostMessage event handling
3. **Smaller scope**: Only widget integration, no REST API
4. **DOM interaction**: Requires browser environment for iframe

## Next Steps

1. ✅ Review commerce SDK strategy and patterns
2. ⏭️ Access Swapped.com on-ramp documentation for exact PostMessage event formats
3. ⏭️ Begin Phase 1: Foundation (types, errors, utilities)
4. ⏭️ Implement widget factory function
5. ⏭️ Add PostMessage communication layer
6. ⏭️ Build event system
7. ⏭️ Write comprehensive tests
8. ⏭️ Create documentation
