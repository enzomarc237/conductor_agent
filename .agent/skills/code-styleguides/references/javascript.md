# Google JavaScript Style Guide Summary

## 1. Source File Basics
- **File Naming:** All lowercase, with underscores or dashes. Extension: `.js`
- **Encoding:** UTF-8. **Whitespace:** ASCII spaces only, tabs forbidden.

## 2. Source File Structure
- Use ES modules (`import`/`export`). Named exports only — **no default exports.**
- `.js` extension mandatory in import paths.

## 3. Formatting
- **Braces:** Required for all control structures, K&R style.
- **Indentation:** +2 spaces. **Semicolons:** Required on every statement.
- **Column Limit:** 80 characters. **Line-wrapping:** +4 spaces continuation.

## 4. Language Features
- Use `const` by default, `let` if needed. **`var` is forbidden.**
- Trailing commas in arrays/objects. No `Array`/`Object` constructors.
- No JS getter/setter properties — use ordinary methods.
- Prefer arrow functions for nested functions. Single quotes for strings.
- `for-of` preferred. Always use `===`/`!==`.

## 5. Disallowed
- `with`, `eval()`, `Function(...string)`, ASI, modifying builtins.

## 6. Naming
- Classes: `UpperCamelCase`. Methods/Functions: `lowerCamelCase`.
- Constants: `CONSTANT_CASE`. Variables: `lowerCamelCase`.

## 7. JSDoc
- Use on all classes, fields, methods. `@param`, `@return`, `@override`, `@deprecated`.

*Source: [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html)*
