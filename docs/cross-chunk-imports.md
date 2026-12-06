# Cross-chunk imports

`optimization.concatenateModules.crossChunkImports` (experimental, `output.module` with `chunkFormat: "module"` only) hoists the ES modules other chunks import into one top-level scope per chunk. The scope ends with `export { local as $<index><usedName> }`, and importers bind those names with a static `import`. `ChunkLinkingPlugin` (`lib/esm/`) picks the modules; `ConcatenatedModule` renders the scope.

With `true`, a size check keeps a module in the registry when linking it would grow the output: it weighs the registry factory, getters and lookups linking saves against the native exports, imports and import statements it adds (`COST` in `ChunkLinkingPlugin`, tuned so no ES module app of `test/sizeCoreReports/` grows). `"always"` skips that check, as the tests do.

Stats show why a module another chunk imports stays in the registry: its `optimizationBailout` holds `Cross-chunk imports bailout: <reason>`.

CI's `cross-chunk-imports` job runs every config case again with the option forced to `"always"` wherever `output.module` and concatenation are on (`TEST_CROSS_CHUNK_IMPORTS=1`, see `test/templates/ConfigTestCases.js`).

## What links

- **Named and namespace imports.** A namespace used as a value, or as the `this` of `ns.f()`, binds an inline namespace object the scope exports under `$<index>`. The scope exports only the names and namespace objects other modules read.
- **Re-exports** (`export { x } from`, `export * from` with known exports, `export * as ns from`), from registry and concatenated modules alike.
- **Importers in the same chunk.** A registry module binds its own chunk's scope through a self-import. A module no other chunk imports, and no linked module needs, stays in its chunk's registry concatenation instead, `"always"` included: linking it saves nothing.
- **Linked modules in other chunks.** A linked module imports another chunk's linked module natively, and its init function calls the other's. Chunks whose scopes would import each other, directly or through other chunks, stay in the registry: the scope evaluated first would read the other's bindings before they are set.
- **Initial chunks** that hold neither the runtime nor an entry module, when every importer is in an initial-only chunk.
- **Entry chunks and other initial chunks imported on demand**, with `publicPath: "auto"` and a file name without a hash, or any file name with [`output.chunkImportMap`](#long-term-caching-outputchunkimportmap): the runtime places every chunk beside the entry, so an on-demand chunk's relative import reaches the instance the page loaded. **The page must load the entry by its output file name**: a query string or another name makes the browser evaluate it a second time. An entry chunk links only for on-demand importers: its own initial chunks still import it through the registry, as the entry imports them first. The entry chunk's module isn't inlined at the top level the linked scope shares.
- **Side effects.** When every load of the chunk runs them before any other effect, in one order all loads agree on, they run when the chunk loads. A load is an entry or one `import()`. The modules the `import()`'s origin statically imports count as already run. Other side effects run in an init function, as rolldown's `strictExecutionOrder` does: each importer calls it where its import stands, so the module runs where the registry would run it. The function declarations stay at the top level; the other top-level declarations become hoisted `var`s the init function assigns. Every module importing one in its scope runs in an init function too.
- **Anonymous default functions**, named inline instead of through `__webpack_require__.dn`.
- **Runtime values** such as `__webpack_public_path__` or `__webpack_hash__`, which read `__webpack_require__` or its properties. The module runs in an init function, and each importer passes its `__webpack_require__` to the call. Importers run after the runtime is set up, so the value is there when the module runs. Importing the runtime chunk instead would put each chunk's file name in the other's hash.

## Long-term caching: `output.chunkImportMap`

With `[contenthash]` file names, a native import writes the imported chunk's hashed file name into the importer. Editing one chunk then renames every chunk that imports it, as Rollup, esbuild, Rolldown and Vite do by default. `output.chunkImportMap` (experimental, `boolean | { baseUrl?, fileName? }`) stops that cascade, like Rolldown's `experimental.chunkImportMap` and Vite's `build.chunkImportMap`:

- **Aliases.** A chunk imports another by an alias: its file name template with every hash swapped for a hash of the chunk id (`lib/esm/getChunkFilename.js`). The runtime loads on-demand chunks by alias too, so it no longer reads their hashes.
- **The map.** webpack emits `importmap.json`, `{ "imports": { "<baseUrl><alias>": "<baseUrl><file>" } }`, holding the final names `RealContentHashPlugin` gives. `baseUrl` defaults to `output.publicPath` when it is a string other than `"auto"`, else `"/"`. Its placeholders are expanded as the runtime expands the public path, and a relative one is written with `./`, since a map ignores an address that is no URL.
- **The page** puts the map in a `<script type="importmap">` before its first module script. With `experiments.html`, webpack injects it at the start of each emitted page's `<head>`, with a relative `baseUrl` written from the page's own directory (`../assets/…` for `pages/sub.html`). A page that already has an import map gets a second one, which older browsers reject.
- **`baseUrl` must name the chunks' directory as the page sees it.** The browser resolves map keys against the page URL, but a chunk's imports against the importing chunk's URL. So `baseUrl`, resolved against the page URL, must reach the chunks' directory. With the page at `/index.html` and chunks under `/assets/`, `baseUrl: "/assets/"` and `"assets/"` both work; the default `""` from `publicPath: ""` doesn't.
- **Hashed entry chunks** link too: the map resolves the alias to the file the page loaded.

`watchCases/cache/chunk-import-map` edits two modules and checks that only their two chunks are renamed.

Limits:

- **Browsers only.** Node.js and module workers read no document import map, so the aliases resolve to no file there.
- **Prefetch and preload** still name the hashed files, so a runtime using them still changes with each chunk. A runtime that reassigns `__webpack_public_path__` builds them from the alias instead, which a hint can't resolve, so it leaves them out.
- **Literal `import()` specifiers** for on-demand chunks give way to `__webpack_require__.u`, which names the aliases.

## Limitations

These stay in the registry, by design or until future work lifts them:

| Case                                                                                                       | Why                                                                                             | Future work                             |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------- |
| Module in more than one chunk                                                                              | A copy per chunk splits its state and identity                                                  | Needs `splitChunks` to place it once    |
| CommonJS module or `require()` importer                                                                    | Reads the registry's module object                                                              | None planned                            |
| Hot module replacement                                                                                     | A static binding can't be swapped; HMR already bails concatenation                              | None planned                            |
| Entry chunk with another `publicPath` than `"auto"`, or a hashed file name without `output.chunkImportMap` | Lazy chunks resolve against `publicPath`; a lazy chunk is hashed before the entry               | None planned                            |
| Entry chunk whose entry awaits at its top level                                                            | An `import()` the entry awaits would wait on the entry it imports in turn                       | None planned                            |
| Entry chunk that exports a library                                                                         | A linked scope turns off entry inlining, which the library's live exports rely on               | None planned                            |
| On-demand importer of an initial chunk, under the same conditions                                          | Same as above                                                                                   | None planned                            |
| Chunk shared by more than one runtime                                                                      | Each runtime keeps its own instance                                                             | None planned                            |
| Chunk loaded both initially and on demand                                                                  | Two URLs can mean two instances                                                                 | None planned                            |
| Side effects with `output.strictModuleExceptionHandling` and no `strictModuleErrorHandling`                | The registry runs a module that threw again on the next import; a native module keeps its error | None planned                            |
| `import()`, deferred import, re-export the registry checks at runtime                                      | Need the registry's exports object or loader                                                    | None planned                            |
| `new URL()`, `__webpack_module__`                                                                          | Read a registry module or module object, which the chunk installs after its scope runs          | None planned                            |
| Non-identifier used export name                                                                            | `export { … as name }` needs an identifier                                                      | Use string export names where supported |
| Eval devtools, non-module chunk formats                                                                    | No native `export` can stand there                                                              | None planned                            |

Other limits:

- **Timing:** an effect every load runs first runs when its chunk's file evaluates, not inside the `import()` callback. Order among modules holds; interleaving with unrelated async code can differ.
- **Init functions:** a hoisted `var` has no temporal dead zone, so reading a `let`, `const` or class before its declaration gives `undefined` instead of throwing. A registry concatenation calls an init function in its import's place even where the importer itself runs lazily behind a `require()`.
- **Bytes:** with `true`, the size check keeps every ES module sample app at or below its registry size (`node-ssr-esm`: 98,858 → 98,251 bytes gzipped; `react-1k-esm` and `webworker-esm` unchanged). `"always"` skips the check: `react-1k-esm` grows from 74,601 to 77,164 bytes gzipped and `webworker-esm` from 36,741 to 39,635. A namespace used as a value costs an inline namespace object: in a two-export example the shared chunk grows from 162 to 241 bytes gzipped.
