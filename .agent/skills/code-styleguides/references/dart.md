# Dart Code Style Guide Summary

## 1. Style
- Types/extensions/enums: `UpperCamelCase`. Packages/files: `lowercase_with_underscores`.
- Other identifiers: `lowerCamelCase`. Constants: `lowerCamelCase` preferred.
- Format with `dart format`. 80 char line limit. Curly braces for all flow control.

## 2. Documentation
- `///` doc comments for public APIs. Start with single-sentence summary.
- Use `[]` for identifier references. Prose for params/returns/exceptions.

## 3. Usage
- No explicit `null` initialization. Use interpolation for strings. Collection literals.
- `.isEmpty`/`.isNotEmpty` over `.length`. Function declarations over lambdas when named.
- `final` for non-reassigned locals. `async`/`await` over raw Futures.

## 4. API Design
- Consistent terms. Descriptive noun last. Boolean: `isEnabled`, `canClose`.
- Side effects: imperative verb (`list.add()`). Return value: noun phrase (`list.elementAt()`).
- `final` fields preferred. Small interfaces. `const` constructors when possible.
- Override `hashCode` with `==`. Avoid custom equality on mutable classes.

*Sources: [Effective Dart](https://dart.dev/effective-dart/)*
