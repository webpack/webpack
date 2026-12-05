This example shares one `WebAssembly.Memory` between the main thread and a worker.

A WebAssembly module imports its memory like any other value: the import `"./memory.js" "memory"` is the `memory` export of `memory.js`.
So no webpack option is needed. A JavaScript module creates a shared memory and exports it, and `counter.wasm` imports it.

Each thread instantiates `counter.wasm` on its own, so each one must import the _same_ memory object:

- the main thread creates it with `shared: true` and sends it to the worker with `postMessage`;
- in the worker, `memory.js` waits for that message with top-level `await`, so `counter.wasm` is instantiated only once the memory has arrived.

The memory's `initial`, `maximum` and `shared` settings must match the import the WebAssembly module declares.
A page can only create a shared memory when it is [cross-origin isolated](https://developer.mozilla.org/en-US/docs/Web/API/Window/crossOriginIsolated), so serve it with these headers:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

# example.js

```javascript
_{{example.js}}_
```

# worker.js

```javascript
_{{worker.js}}_
```

# memory.js

```javascript
_{{memory.js}}_
```

# counter.wasm

To rebuild `counter.wasm`, save this WebAssembly text as `counter.wat` and run `wat2wasm --enable-threads counter.wat`:

```wat
(module
  (import "./memory.js" "memory" (memory 1 1 shared))
  (func (export "get") (result i32)
    (i32.load (i32.const 0)))
  (func (export "set") (param i32)
    (i32.store (i32.const 0) (local.get 0))))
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
