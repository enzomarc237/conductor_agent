# Google C# Style Guide Summary

## 1. Naming
- PascalCase: classes, methods, constants, properties, namespaces, public fields.
- _camelCase: private/internal/protected fields. camelCase: locals, parameters.
- Interfaces: `I` prefix. Type params: `T` prefix.

## 2. Formatting
- 2 spaces indent. K&R braces. Column limit 100. One statement per line.

## 3. Declaration Order
1. Nested classes/enums/delegates/events 2. Static/const/readonly fields 3. Fields/properties 4. Constructors 5. Methods. Within: public → internal → protected → private.

## 4. Language Features
- `var` encouraged when type is obvious. Expression-bodied for simple properties.
- String interpolation. Collection initializers. `?.`/`??` null operators. Pattern matching.

## 5. Best Practices
- Almost always class over struct. Explicit access modifiers. `const`/`readonly` when possible.
- `using` at top, `System` first. Prefer `IEnumerable`/`IReadOnlyList` for immutable inputs.
- `List<>` for public, arrays for fixed-size. LINQ for readability.

*Source: [Google C# Style Guide](https://google.github.io/styleguide/csharp-style.html)*
