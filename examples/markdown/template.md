# Markdown examples

This example demonstrates how to use Markdown files, convert (transform) them to HTML, or import them as is.

> **Experimental:** `webpack.markdown.syntax`, its `SourceProcessor` and both plugins may change in any release.

`SourceProcessor` converts the files, with no other dependency. It applies two plugins:

- `htmlPlugin` prints HTML instead of Markdown.
- `sanitizePlugin` makes Markdown from an untrusted author safe to show. It turns raw HTML into text and empties a link or image URL whose scheme is not allowed, such as `javascript:`.

webpack watches the imported Markdown files. In watch mode a change converts the file again, and with hot module replacement (on by default in `webpack-dev-server`) `example.js` renders the new content without reloading the page.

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
