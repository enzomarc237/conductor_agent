# Google Python Style Guide Summary

## 1. Language Rules
- Run `pylint`. Use `import x` for packages, `from x import y` for submodules.
- Use built-in exceptions. No bare `except:`. Avoid mutable global state.
- No mutable default arguments. Use implicit false (`if not list:`), `is None` for None checks.
- Type annotations strongly encouraged for public APIs.

## 2. Style Rules
- **Line Length:** 80 chars. **Indentation:** 4 spaces, never tabs.
- Two blank lines between top-level defs, one between methods.
- `"""Triple double quotes"""` for docstrings. Start with one-line summary. Include `Args:`, `Returns:`, `Raises:`.
- Use f-strings. `TODO(username):` format. Imports on separate lines, grouped: stdlib, third-party, local.

## 3. Naming
- `snake_case`: modules, functions, methods, variables.
- `PascalCase`: classes. `ALL_CAPS`: constants.
- `_internal_variable`: internal use with leading underscore.

## 4. Main
- All executables need `main()` with `if __name__ == '__main__':` guard.

*Source: [Google Python Style Guide](https://google.github.io/styleguide/pyguide.html)*
