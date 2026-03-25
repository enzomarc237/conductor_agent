# Google TypeScript Style Guide Summary

## 1. Language Features
- Always `const` or `let`. **`var` forbidden.** `const` by default.
- ES6 modules only. **No `namespace`.** Named exports only — **no default exports.**
- No `#private` fields — use TypeScript's `private` modifier.
- Mark non-reassigned properties `readonly`. **Never use `public`** (it's default).
- Function declarations for named, arrow for anonymous. Single quotes. `===`/`!==`.
- **Avoid type assertions (`as`) and non-null assertions (`!`).**

## 2. Disallowed
- **`any` type** — prefer `unknown`. No wrapper objects (`String`, `Boolean`, `Number`).
- No ASI. No `const enum`. No `eval()`/`Function(...string)`.

## 3. Naming
- `UpperCamelCase`: classes, interfaces, types, enums, decorators.
- `lowerCamelCase`: variables, parameters, functions, methods, properties.
- `CONSTANT_CASE`: global constants, enum values.
- **No `_` prefix/suffix** for any identifiers.

## 4. Type System
- Rely on inference for simple types. Be explicit for complex.
- Prefer `?` over `|undefined`. Use `T[]` for simple, `Array<T>` for complex unions.
- **Do not use `{}`** — prefer `unknown`, `Record<string, unknown>`, or `object`.

## 5. Comments
- `/** JSDoc */` for documentation, `//` for implementation.
- No type annotations in `@param`/`@return` (redundant in TS).

*Source: [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)*
