# Markdown examples

This example demonstrates how to use Markdown files, convert (transform) them to HTML, or import them as is.

`webpack.markdown.syntax` converts the files, with no other dependency:

- `htmlPlugin` prints HTML instead of Markdown.
- `sanitizePlugin` makes Markdown from an untrusted author safe to show. It turns raw HTML into text and empties a link or image URL whose scheme is not allowed, such as `javascript:`.

This API is experimental and may change.

Configuration example:

```javascript
_{{webpack.config.mjs}}_
```

Code example:

```javascript
_{{example.js}}_
```

# dist/output.js

```javascript
_{{dist/output.js}}_
```

# Info

## Unoptimized

```
_{{stdout}}_
```

## Production mode

```
_{{production:stdout}}_
```
