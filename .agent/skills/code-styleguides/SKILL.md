---
name: code-styleguides
description: Language-specific code style guides for Conductor projects. Covers General, JavaScript, TypeScript, Python, Go, C++, C#, Dart, and HTML/CSS conventions based on Google Style Guides. Use when users ask about code style, naming conventions, formatting rules, or language-specific best practices.
---

# Code Style Guides

Conductor includes curated style guides for multiple languages based on industry-standard conventions (primarily Google Style Guides). These guides are copied to `conductor/code_styleguides/` during project setup and serve as the authoritative standard for code review.

## Available Guides

| Guide | Languages/Domains |
|-------|-------------------|
| `general.md` | Universal principles — readability, consistency, simplicity, maintainability |
| `javascript.md` | Google JavaScript — ES modules, formatting, naming, JSDoc |
| `typescript.md` | Google TypeScript — type system, naming, disallowed features |
| `python.md` | Google Python — PEP 8 extensions, docstrings, type annotations |
| `go.md` | Effective Go — gofmt, naming, control structures, concurrency |
| `cpp.md` | Google C++ — C++20, naming, headers, classes, modern features |
| `csharp.md` | Google C# — naming, formatting, language features, best practices |
| `dart.md` | Effective Dart — style, documentation, usage, API design |
| `html-css.md` | Google HTML/CSS — semantics, class naming, formatting |

## Guide Selection by Tech Stack

- **Web Frontend**: `javascript.md` + `typescript.md` + `html-css.md`
- **Node.js Backend**: `javascript.md` or `typescript.md`
- **Python**: `python.md`
- **Go**: `go.md`
- **Mobile (Flutter)**: `dart.md`
- **Game/Systems**: `cpp.md`
- **Unity/.NET**: `csharp.md`

Always include `general.md` for universal principles.

For individual guide contents, see the files in [references/](references/).
