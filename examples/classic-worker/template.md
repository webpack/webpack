This example shows how `module.parser.javascript.classicWorker` keeps a `type: "classic"` worker a classic script under `output.module`.

By default (`"module"`), webpack rewrites `new Worker(url, { type: "classic" })` to a module worker when it emits ES modules. With `"preserve"`, the worker stays a classic script, so it can call `importScripts()`. Its code is bundled into one file, because a classic worker can't load module chunks. A `/* webpackClassicWorker: "module" */` or `/* webpackClassicWorker: "preserve" */` comment overrides the option for one call.

# example.js

```javascript
_{{example.js}}_
```

# legacy-worker.js

```javascript
_{{legacy-worker.js}}_
```

# module-worker.js

```javascript
_{{module-worker.js}}_
```

# webpack.config.js

```javascript
_{{webpack.config.js}}_
```

# dist/main.js

```javascript
_{{dist/main.js}}_
```

# dist/legacy.js

```javascript
_{{dist/legacy.js}}_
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
