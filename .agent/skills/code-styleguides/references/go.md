# Effective Go Style Guide Summary

## 1. Formatting
- **`gofmt`:** All code MUST be formatted with `gofmt`. Non-negotiable.
- Tabs for indentation. No strict line length limit.

## 2. Naming
- `MixedCaps`/`mixedCaps` — no underscores. Uppercase = exported, lowercase = unexported.
- Package names: short, single-word, lowercase. No `Get` prefix on getters.
- Interfaces: method name + `-er` suffix (`Reader`, `Writer`).

## 3. Control Structures
- `if`: no parens, braces mandatory, can include init statement.
- `for`: only loop construct. Use `for...range` for iteration.
- `switch`: no automatic fallthrough. Can use without expression for if-else chains.

## 4. Functions
- Multiple returns standard (`value, err`). Named return params for clarity.
- `defer` for cleanup (file closing, mutex unlocking).

## 5. Data
- `new(T)`: allocate + zero + return pointer. `make(T)`: init slices/maps/channels only.
- "Comma ok" for map access: `value, ok := myMap[key]`.

## 6. Interfaces
- Implicit implementation (no `implements` keyword). Prefer small, single-method interfaces.

## 7. Concurrency
- Share by communicating, not vice versa. Goroutines + channels.

## 8. Errors
- Explicit handling. Never discard with `_`. `panic` for truly unrecoverable situations only.

*Source: [Effective Go](https://go.dev/doc/effective_go)*
