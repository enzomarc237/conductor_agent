# Google C++ Style Guide Summary

## 1. Naming
- Types: PascalCase. Variables: snake_case. Class members: trailing underscore. Constants: kPascalCase.
- Functions: PascalCase. Accessors: snake_case (`count()`, `set_count()`). Namespaces: lowercase. Macros: ALL_CAPS.

## 2. Headers
- Self-contained. Guards: `#define <PROJECT>_<PATH>_<FILE>_H_`. IWYU: direct includes only.
- Include order: related header, C system, C++ standard, libraries, project.

## 3. Formatting
- 2 spaces indent. 80 char line limit. K&R braces (function def opening brace on next line).
- Always include `default` in switch. `[[fallthrough]]` for explicit fallthrough.

## 4. Classes
- `explicit` for single-arg ctors. `public` inheritance only. Composition > inheritance.
- Use `override`, omit `virtual`. Rule of 5 for copy/move. Data members `private`.

## 5. Functions
- Inputs first (`const T&`), then outputs. Prefer return values over output params.
- Small functions (<40 lines). Default args on non-virtual only.

## 6. Modern C++ (C++20)
- Concepts over `enable_if`. `unique_ptr`/`shared_ptr`. `nullptr` always.
- `constexpr`/`consteval` for constants. Explicit lambda captures. Range-based `for`.
- **Exceptions forbidden.** Avoid RTTI. Minimize macros.

*Source: [Google C++ Style Guide](https://google.github.io/styleguide/cppguide.html)*
