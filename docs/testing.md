# Webpack Test Suite Structure

This document explains the structure of the `test/` directory in the Webpack project using Jest. The directory is organized into multiple folders and files, each serving a specific purpose in testing various aspects of Webpack’s functionality.

## Folder and File Breakdown

Directories come first, in alphabetical order, then the individual files worth their own note. Add a new entry where the alphabet puts it — the sections are deliberately unnumbered, so nothing has to be renumbered around it.

### `__snapshots__/`

- **Purpose**: Stores Jest snapshot files for comparing output consistency over time.
- **Usage**: Used for testing UI components, serialized data, or expected module outputs.

### `benchmarkCases/`

- **Purpose**: Contains test cases for benchmarking Webpack's performance.
- **Usage**: Measures build times, memory usage, and optimization impact.
- **Kinds of case** (picked from the directory name):
  - _build_ (default, e.g. `many-modules-esm/`) — a `webpack.config.mjs` plus an entry; measures one build per scenario (`mode-development`, `mode-development-rebuild`, `mode-production`).
  - `*-unit` (e.g. `js-parser-unit/`) — an `index.bench.mjs` exporting `default (bench) => {…}`; measures a piece of `lib/` directly, with no scenarios.
  - `*-runtime` (e.g. `many-modules-interop-runtime/`) — measures **the emitted bundle**, not the build. The case is compiled once per scenario outside any measured region; the `exec` task then instantiates the output (runtime bootstrap plus every module factory that runs at import time) and calls the entry's exported `run` on it. The rebuild scenario is skipped, since it emits the same output.
  - `*-local` (e.g. `realistic-app-large-local/`) — a build case CI never measures, because simulation mode would exceed the job timeout. Run it with `FILTER`. The `realistic-app` sizes are small (`realistic-app/`, 48 components), `realistic-app-medium-local/` (1,000), `realistic-app-large-local/` (5,000) and `realistic-app-very-large-local/` (20,000).
- **Writing a `*-runtime` case**: the entry must export `run(seed)`, do its work with that opaque seed, and return the result — otherwise the compiler folds the workload away and the bench measures nothing (both are checked and fail the run). The harness forces `target: "node"` and a `commonjs2` library so the output can be instantiated in-process; generate large fixtures from `options.mjs` (`setup()`), as the build cases do.

`exec` is reported per scenario, so a `development`/`production` pair shows what scope hoisting and minification are worth at runtime.

### `cases/`

- **Purpose**: General test cases covering core functionalities.
- **Usage**: Includes unit and integration tests for various modules and features.

### `configCases/`

- **Purpose**: Tests related to Webpack configurations.
- **Usage**: Ensures that Webpack’s configuration (e.g., loaders, plugins) functions correctly.
- **Merged cases**: `optimization/minify-javascript/`, `css/minify-css/` and `html/minify-html/` each run every directory inside them as one case, through `helpers/mergedConfigCases.js`. A directory keeps its own `webpack.config.js`, `test.config.js` (`afterExecute`, `findBundle` and `moduleScope` only), `test.filter.js`, `errors.js` and `warnings.js`, and builds into an output directory of its own. Its `it` titles open with its name. The merged case's own `errors.js` / `warnings.js` (`expectationsOf`) merge the directories' files, each matching only what its directory reports; a directory holding one is built under its own `name` for that. A case needing another hook or `infrastructure-log.js` stays on its own. A directory emitting inputs as assets, each minified by its own `MinimizerPlugin`, uses `helpers/minimizerCases.js`, whose `reportedFor` matches the head of what the plugin reports. Each directory's inputs are copied as syntax fixtures too ([below](#fixtures)).
- **Real-package minification**: `optimization/minify-real-packages/` bundles application scenarios using 25 packages, including Lodash, React, Axios, RxJS, Zod, Redux, Immer, Immutable, date-fns, Moment, Day.js and three. Every scenario asserts known results under unminified production, printing alone, single-pass compression without mangling, and default production minification. Dependencies are bundled from the root lockfile; Axios uses an in-memory adapter, and core-js forces its polyfills while restoring the test realm's built-ins. Node versions below 20 skip the case because it bundles modern package releases. This case needs its own compile timeout for the published libraries, so it stays outside the merged syntax cases. Run with `yarn test:base --runInBand --testPathPatterns=ConfigTestCases.basictest.js -t minify-real-packages`; `ConfigCacheTestCases.basictest.js` runs the same scenarios through persistent caching. Add a scenario file and its entry in `webpack.config.js` to extend the package coverage.
- **Upstream package tests**: `optimization/minify-upstream-packages/` builds Events and Zod under four presets and runs their shipped tests against those exports in child processes. Upstream assertions remain unminified. Events runs its full shipped suite, including its callback-count checks; nine Zod test files run through Node's test runner with compatible Jest runtime matchers, including every parameter-table row. Both suites come from the versions pinned in `yarn.lock`, without downloads during testing. The minifying presets preserve function names because Events asserts them. Each build saves its test output beside its bundles. Run with `yarn test:base --runInBand --testPathPatterns=ConfigTestCases.basictest.js -t minify-upstream-packages`; the cache suite runs the same case. It requires Node 20 or newer and Node's test runner CLI.
- **Lazy barrel cases**: every `lazy-barrel/` case applies `_helpers/checkBuildOrder.js`, directly or through `createLazyMakeTest`: after the build, it builds again once per source file with that file read late, and each build must provide the same exports and emit the same assets. A failure names the late file and what changed. The cache suite skips these builds.

### `external/`

- **Purpose**: Every git submodule webpack checks out for testing — today the four spec corpora below and terser's, swc's and oxc's own tests. Nothing here is webpack's to edit: each directory belongs to its upstream project, and this repository only pins a commit.

#### `test262-cases/`

- **Purpose**: ECMAScript test262 conformance test cases.
- **Usage**: Git submodule — initialize with `git submodule update --init test/external/test262-cases`. Test runners: `test/specCases/test262.spectest.js`, which builds and runs each test under `test/language` in development, in production unminified (a failure there is webpack's own, not a minimizer's), and in production minified with webpack's printer. The minified mode keeps function and class names, and turns `pure_getters`, `pure_conversions` and `pure_heritage` off, as test262 reads names and properties that throw and converts and extends values that run code or throw on purpose. What each minimizer still fails is listed by reason in its `MINIFIED_FAILURES` table, and a listed case that passes fails the suite until removed. `test/specCases/test262-library.spectest.js` runs every other test the same way (`built-ins`, `annexB`, `intl402`, `staging` and `harness`). An engine misses some of what those test, so a case that fails there and also fails unbundled passes, and the cases that need agents (the host's threads) are skipped. And `test/specCases/minify-corpora.spectest.js`, which minifies each test with webpack's printer and with terser.

#### `html5lib-tests/`

- **Purpose**: WHATWG html5lib-tests tokenizer conformance cases for `lib/html/syntax`.
- **Usage**: Git submodule — initialize with `git submodule update --init --depth 1 test/external/html5lib-tests test/external/wpt`: the runner reads both corpora. Test runner: `test/specCases/html5lib.spectest.js` (`yarn test:html5lib`) compiles every input as a webpack HTML entry to confirm the full pipeline handles it without crashing.

#### `wpt/`

- **Purpose**: web-platform-tests, read two ways. `html/syntax/parsing/resources/*.dat` is the HTML tree-construction conformance corpus for `parseHtml` (html5lib-tests dropped its copy in `224991e`). The `.html` documents under `html/`, `conformance-checkers/` and `dom/nodes`, plus the declarations the `css/**/parsing/` tests state a verdict for, are the printers' corpus: minifying must not change the DOM webpack's parser builds, the DOM Chrome builds, or the style Chrome computes.
- **Usage**: Git submodule — initialize with `git submodule update --init --depth 1 test/external/wpt` (the repository is ~161k files, so keep it shallow). Test runners: `test/specCases/html5lib.spectest.js` (`yarn test:html5lib`), which also reads `test/external/html5lib-tests` — initialize both to run the whole suite — and `test/specCases/syntaxEquivalence.spectest.js` (`yarn test:syntax-equivalence`), whose browser tiers need a Chrome (`CHROME_EXECUTABLE_PATH` picks a binary other than the pinned build). A document that is not UTF-8 is skipped: the encoding fixtures are UTF-16, which no string API can read as source.

#### `css-parsing-tests/`

- **Purpose**: CSS Syntax Level 3 conformance corpus for `lib/css/syntax`.
- **Usage**: Git submodule — initialize with `git submodule update --init test/external/css-parsing-tests`. Test runner: `test/specCases/cssParsing-webpack.spectest.js` (`yarn test:css-parsing`) compiles every input as a webpack CSS entry to confirm the full pipeline handles it without crashing.

#### `xml-conformance-suite/`

- **Purpose**: the W3C XML Conformance Test Suite (lddubeau's packaging) for `parseHtml(…, { xml: true })` and the XML printer.
- **Usage**: Git submodule — initialize with `git submodule update --init --depth 1 test/external/xml-conformance-suite`. Test runner: `test/specCases/xmlconf.spectest.js` (`yarn test:xmlconf`) compares every document the suite gives an expected output for to James Clark's canonical form, and checks that every document, minified or beautified, reads back to the canonical form of its source. Documents needing an external entity or DTD, and XML 1.1 ones, are counted rather than run. Without the submodule the suite registers a no-op and passes, so a green run then says nothing.

#### `swc/`

- **Purpose**: swc's repository, read only under `crates/swc_ecma_minifier/tests`: its fixtures with their configs, the tests `exec.rs` and `mangle.rs` write inline, and the libraries it measures itself on. Each is held to terser's bytes like the terser corpora; a test with an `expected.stdout`, and every `exec.rs` test, also has its outputs run, and webpack's output may be no bigger than each fixture's recorded `output.js`, nor than what swc's port of a terser case records when its `passing.txt` lists it, unless `SWC_SMALLER` lists why.
- **Usage**: Git submodule — initialize with `git submodule update --init --depth 1 test/external/swc`. Test runner: `test/specCases/minify-corpora.spectest.js` (`yarn test:minify-corpora`).

#### `oxc/`

- **Purpose**: oxc's repository, read only under `crates/oxc_minifier/tests`: the source each `test…(` helper call in its Rust tests passes first, but TypeScript. Each is held to terser's bytes like the other corpora, and under the default minimizer's options every source of every corpus but test262 is also minified by `oxc-minify`: webpack's output may be no bigger than oxc's unless `OXC_SMALLER` lists why, and an oxc output that misprints is no lead.
- **Usage**: Git submodule — initialize with `git submodule update --init --depth 1 test/external/oxc`. Test runner: `test/specCases/minify-corpora.spectest.js` (`yarn test:minify-corpora`), which also fails when the pin and the installed `oxc-minify` disagree.

#### `terser/`

- **Purpose**: terser's own repository. Its `test/compress` cases and `test/input` files are two of the seven corpora `lib/javascript/syntax-printer.js` is held to (test262, swc's fixtures, `exec.rs` and `mangle.rs` tests, and oxc's tests are the other five): each source is minified by terser as published and by webpack's printer under several option sets, and the outputs, or the errors, must be byte-for-byte the same, but for what webpack's `correct` phase fixes. A case stating its `expect_stdout` also has each output run in terser's sandbox, which must print it — or, for `expect_stdout: true`, do whatever its input does, a throw or silence included.
- **Usage**: Git submodule — initialize with `git submodule update --init --depth 1 test/external/terser`. Test runner: `test/specCases/minify-corpora.spectest.js` (`yarn test:minify-corpora`), which also fails when the pin and the installed `terser` disagree, so bumping the dependency means moving the pin with it. A new corpus is one entry in its `CORPORA` list.

### `fixtures/`

- **Purpose**: Stores sample/mock data used in tests.
- **Usage**: Helps in creating consistent test cases with predefined inputs.
- **Prettier corpus**: native inputs live under each language's `prettier-*` fixtures, with pinned provenance in `_shared/`. See [the import policy and command](./prettier-fixtures.md).
- **Markdown parser suites**: `fixtures/markdown/<parser>-suite-*` holds inputs from the test suites of ten Markdown parsers. Each `_shared/parser-suites/<parser>/manifest.json` pins the upstream commit and maps each fixture to its upstream path and line. An input is kept only when its token sequence, under CommonMark and GFM together, matches no other fixture or specification example.
- **JavaScript behavior**: `minify-behavior-es5-*` and `minify-behavior-modern-*` fixtures compare execution under printing alone, compression without mangling, compression with top-level mangling, retained side effects, and output without semicolons. Traces cover argument mapping, coercion, evaluation order, exception precedence, iterators, classes, generators, async completion and module live bindings. Custom getters and conversions run with their purity assumptions disabled. Run with `yarn test:base --runInBand --testPathPatterns="test/specCases/javascript/invariants.spectest.js" -t minify-behavior-`.
- **Syntax compiled for older targets**: each `minify-downlevel-<syntax>-<compiler>` fixture holds what TypeScript, Babel, swc or esbuild compiles `fixtures/javascript/_shared/downlevel/<syntax>.js` to, and compares its execution before and after minifying. The first line names the compiler, its version and its target. To add a syntax, write the program there, printing what it does with `console.log` and never a function's `name`, which mangling changes.
- **Syntax fixtures**: `fixtures/<css|html|xml|javascript|markdown>/<name>/index.<ext>` is one input to `specCases/<lang>/invariants.spectest.js` (run by CI's `invariants` job, not `unit`), which snapshots its tokens, parse, errors and prints, and holds it to the relations in `helpers/syntaxInvariants/`: `spans`, `slices`, `purity` and `numbering` for the parser, each cut short inside a construct held to `spans` and `slices` as well (reported as `cut spans` and `cut slices`); idempotence (cuts included), respellings, `notices` and `meaning` for the printer; `behavior` for JavaScript, with a compressing preset's output held to a second pass (`idempotence` under mangling, and `residue`), as `yarn test:invariants:js` holds the corpus; and `scaling` for a fixture built at a size; and `lifecycle` for the processor's runs: a visitor or a renderer that throws, a stop, a skip and a nested run must leave the next run as it was. `readings` (relations `entries`, `helpers` and `readings`) holds a parser's other entry points, the helpers that spell text and, in JavaScript, a program's ESTree objects to what the source reads as. `numbering` asks that `ordinal()` names one node, and the same one in a second walk. Each print but a `copy` one is also held to the print of the fixture's kept tree. `lifecycle` asks that one run changes nothing for another, in a walk and in a minifying print: a visitor that throws, stops or only reads, a run a visitor or a renderer starts, a direct parse a visitor tries, and a tree kept past another run, or taken from a direct parse and lent back. `notices` asks that the comments a minifier must keep survive (CSS and JavaScript legal notices, HTML conditional comments, server-side includes and `<?…?>`); `meaning` that the output reparses to what its source says (HTML and XML under every preset, CSS under `beautify`, JavaScript under the presets printing alone). XML's notices are the comments its minifier keeps (conditional comments, server-side includes, `<![` and legal notices: a comment opening with `!` or annotated `@license` or `@preserve`), and a compressing JavaScript preset owes only the banner's. Each CSS fixture is also held to `agreement` with css-tree, and each CSS and HTML fixture to `skip`: a parse told to leave nodes out finds the same rules and declarations, or elements. Each JavaScript fixture's tree holds every node once and after its children, and is written alike from ESTree objects in one pass and in two; it is held to `acorn` (its tree, tokens, comments, inserted semicolons, trailing commas and errors are acorn's) and to `scopes` (its scope analysis is eslint-scope's). Which relation holds where, and why: [COMPARE_TOOLS.md](../tooling/COMPARE_TOOLS.md). Each language's `invariants` suite takes its fixtures by name under [parts](#splitting-one-file-across-workers) (`test:unit:invariants` passes `--parts=8`), so Jest runs them on parallel workers; `purity` and `scaling` run in part 1 alone, as they read every fixture together. Every runner labels each snapshot entry by what it holds and keeps it in the fixture's `snapshot.md` ([Snapshot entries](#snapshot-entries)), and writes the tokens as one line in one format, read as [Token lines](#token-lines) says. Beside it, read by `helpers/fixture.js`:
  - `options.json` — additional print option sets; every fixture already prints under `{"mode":"beautify"}`, `{"mode":"minify"}` and `{"mode":"copy"}`, in that order, with duplicate sets run only once. In JavaScript, each set naming none of `print`, `visit`, `minimizer` and `check` must also print the same code when a source map is asked for, and the map must stay inside both texts, in order, and map each name to itself where nothing is compressed or renamed (relation `source map` in `expected.json`). In JavaScript, `"maps": [<text>, [<printed>, <source>], …]` on a set also lists texts whose first place in the print must map to their first place in the source. In JavaScript, `"behavior": true` on a set also runs its print against the source, which must print and throw the same (every script is run that way already under the presets printing alone); where printing the print again under the set gives other code, that runs too (relation `behavior again`). In JavaScript, `"maxGzip": <bytes>` on a set limits the gzip size of its print (Node.js only, as Bun and Deno build zlib differently), so an update of its snapshot cannot grow it unnoticed. With `"behavior": true`, HTML renders the print and the source in the pinned Chrome (`helpers/syntaxInvariants/behavior.js`), at each width of `RENDER_WIDTHS`, and every element's boxes, its `style` attribute and the text a reader sees must match. In CSS it builds the elements either sheet's selectors reach and holds each one's computed style alike at every breakpoint a query names (`compareStyles`, at the default media; the print emulation stays the `syntax-equivalence` suite's). In XML it draws an SVG document and its print as images onto one canvas and holds them alike pixel for pixel, a channel moving past `SVG_CHANNEL_TOLERANCE` counting; pixels rather than elements, as a print may merge, convert or drop elements and draw the same, and a document whose root is no `<svg>` answers nothing, so marking one fails. In Markdown micromark renders the source and the print to HTML under the set's `dialect` and `frontmatter`; HTML that differs after `canonicalHtml` is then rendered and compared as in HTML, so only whitespace HTML collapses may differ. Each marks only a `SourceProcessor` set, and its `expected.json` entries answer for the marked sets alone. In XML every set prints as XML; a set names `"xml": false` only to print as HTML. `"renderEmbeddedSource": "<name>"` (or `{ "name", "options"?, "async"? }`, `async` answering through a Promise) picks a renderer from `helpers/embeddedRenderers.js`, and `{ "regexp": "<source>", "flags"?: "<flags>" }` stands for a RegExp anywhere in a set. In JavaScript the fixture's `setup.js` and `invoke.js`, where present, run before and after the source and its print, to define what it reads and to call what it declares; a set with `"sourceType": "module"` runs both as modules. `"map": true` asks for a source map, snapshotted as `map`. Three keys send a set through `readPrint`:
    - `"print": "<name>"` picks the printer: `process` (the default), `processAsync` or the language's minimizer (`cssMinify`, `htmlMinify`, `xmlMinify`, `jsMinify`). Test what a minimizer adds around the print (comment extraction, a caller's renderer, its refusals and reports) in a `configCases/` build through `minimizer-webpack-plugin`. Name the minimizer here only for what no build reaches: a `Buffer` asset (the plugin hands a minimizer without `supportsBinary` a string) and a call without a renderer (the plugin passes its own).
    - `"visit"` fires visitors during a `process` or `processAsync` print. `true` logs every node entered as its type, name and range and every one left as `/` and its type, on one line. A visit spec `{ "types"?, "fields"?, "exit"?, "at"? }` names the `NodeType`s to visit, the reads to log on each enter, and whether exits are logged, a line per call. `at` lists actions, each `{ "type", "on"?, "name"?, "source"? (a prefix), "index"?, "nth"? (of the calls the rest matches), "do", "with"?, "args"? }`, where `do` is `skipChildren`, `stop`, `remove`, `replace` (`with` is the text) or another edit called with `args` (`replaceWith`, `insert`, `setName`, `setValue`, `setFlag`, `setText`, or `replaceText` in a `copy` print); `{ "Field": "<name>" }`, `{ "Part": "<name>" }` and `{ "Flag": "<name>" }` stand for the parser's numbers. The log marks each action taken as `!<do>`, with the message of one refused. A set without `mode` walks and prints nothing. A CSS `skip.types` lists `NodeType` names, which `buildSkipSet` turns into the skip set.
    - `"minimizer": { "extractComments"?, "sourceMap"?, "buffer"?, "asset"? }` sets the minimizer's other arguments: its `extractComments` argument, an input source map read from a file in the fixture's directory, a `Buffer` asset, and the asset's name (`index.<ext>` by default).
    - The snapshot holds the code (or `throws: …`) as `code`, followed by each non-empty value the print returned beside it under a `── <key>` line: with `print` naming the minimizer, every key (a source map among them); otherwise the warnings, errors and extracted comments. The `visit` log (`visits`) and a recording renderer's offers (`offers`) come last.
  - `parse.json` — extra calls, each `{ "entry"?, "options"?, "visit"?, "pos"?, "check"? }`. Each runner's `ENTRIES` lists the entry names; an unknown name or key, or a key the entry does not take, throws.
    - `entry` names a public entry point other than the document parse (`parseProgram` in JavaScript, `parseAStylesheet` in CSS, `parseHtml` in HTML and XML), which runs where it is absent. JavaScript's `parse` reads with a build's options and writes `estree`; its `analyzeScope` writes `scopes`. A helper reading the whole input as one value (`decodeEntities`, `sheetClosing`, `parseSrcset`, `decodeXmlEntities`, …) writes `answer`.
    - `options` are its JSON options. A CSS `skip.types` lists `NodeType` names, which `buildSkipSet` turns into the skip set.
    - `pos` is the offset to start reading at.
    - `options.skipsAfter`, `"every open tag"` or `"the first open tag"`, has an HTML tokenizer run's callback answer an offset one past those tags' end.
    - `"visit": true` logs the entry's callbacks as one more snapshot entry, `callbacks`.
    - A visit spec's read is `name`, `value`, `source`, `range`, `loc`, `childCount`, `index` or `parent`; or `flag:<Flag>`, `fieldCount:<Field>`, or `rangeOf`, `startOf`, `endOf`, `textOf` or `sourceOf` followed by `:<Part>`.
  - `setup.js`, `invoke.js` — in JavaScript, what runs before and after both the source and its print where a set marks `"behavior": true`, in one script with them: globals to define (a getter that logs, a function that throws) and calls to make. `cases.json` runs them once per entry, each an object whose keys are globals of that run, e.g. `[{ "throws": false }, { "throws": true }]`.
  - `snapshot.md` — the fixture's snapshot entries, which the runner writes ([Snapshot entries](#snapshot-entries)); never edit it by hand, run with `-u`.
  - `calls.json` — calls of the parser's helpers no source reaches: by helper name, each call as `[<arguments>, <answer>]`, the answer left out where it is undefined.
  - `expected.json` — known differences the invariants may report, each `{ "relation", "contains", "presets"?, "why" }`: a finding of that relation whose repro holds `contains`, under one of `presets` (every preset where absent). An entry no finding needs fails as stale. TypeScript's `node` relation compares with Node.js's own type stripping, and its entry may name in `nodeBefore` the major version that no longer differs. A known bug's `why` opens with `known bug:`. In JavaScript, a `behavior` or `behavior again` entry without `presets` answers for every set `options.json` marks, one whose `presets` are such sets (as JSON, without `behavior`, `maxGzip` and `maps`) for those, and one naming `format` or `beautify` for the invariants' own run.
  - `edits.json` — in JavaScript, the replacements code generation makes to the source, each `{ "edits", "prefix"?, "suffix"?, "refused"?, "why" }`; `PackedScopeLog.unittest.js` holds the scope log mapped through them to the one a parse of the result writes, or to being refused.
  - `fixed.css` — an equivalent CSS input whose minified output must match the fixture's, with empty rules retained.
  - `fixture.js` — what JSON cannot hold, as CommonJS in Node 10 syntax ([example](../test/fixtures/css/invariants-runner-fixture-code/)):
    - `source()` returns the input, for one generated in code or holding a character no file can (a lone surrogate); the fixture then has no `index.<ext>`, and having both throws. Each snapshot entry of such an input longer than 400 characters holds its length, a digest and its first and last 200 characters.
    - `source(n)`, declaring the parameter without a default (`source.length` says the fixture scales), also builds the input at size `n`; `source()` passes `undefined` for the size the snapshots hold. One test per runner holds every such fixture to `scaling`: it prints the input at 64 and 128 under the first preset and `beautify` and counts, with V8's precise block coverage, how often each block of `lib/` is entered. A block entered at least 16 times per unit of the larger size and more than 3 times as often as at the smaller fails: one entered once per unit doubles, one in a loop over the input quadruples. Counts, unlike time, are the same on every machine; native work (a RegExp, `indexOf`) is not counted, function call counts are left out (a call V8 inlined is not counted), and a runtime whose inspector cannot count synchronously skips the test. Only code compiled after counting starts is counted, so the runner loads a copy of the syntax for it with `jest.isolateModules`. An `expected.json` entry with `"relation": "scaling"` excuses one; a quadratic printer before #23377 grew 3.9–12.6× there.
    - Any other export is what `{ "fixture": "<export>" }` stands for anywhere in `options.json` or `parse.json`, exactly where the JSON value would go, e.g. `"transforms": { "comments": { "fixture": "keepLicense" } }` or `"renderEmbeddedSource": { "fixture": "myRenderer" }`; an unknown name throws.
    - `"visit": { "fixture": "<export>" }`, in a print set, calls the export with the visit log and the parser's enums, and the visitor map it returns fires; what it writes to the log is snapshotted.
    - `"check": { "fixture": "<export>" }`, in a print set or a run, calls the export with the printer's result (or the run's values) and `{ source, spec, visits }`, `visits` being a print's visit log, and snapshots what it returns as JSON, as `check`: in a print before the visit and renderer logs, in a run last. Return a summary rather than asserting, and keep engine-dependent values (error messages) out of it. Never return what the run or print already snapshots (its tree, code or visits), or a slice of it: a `check` computes something no other entry shows. One that runs programs as Node.js does runs them with `helpers/runScript.js`, on a thread each, never in a process each. State an export keeps, such as a renderer's call count, is read back and reset by a `check`.
  - **Size budget**: a source longer than `INVARIANT_BUDGET` (20,000 characters, in `helpers/fixture.js`) gets every snapshot, and is held to spans and to idempotence, with what the preset keeps, under the first preset; the runner's purity test still reads it among all the others. Cuts, slices, respellings and the other presets print or parse it again per site or per preset: over the 122 generated CSS fillers (mostly 100–650 KB) they took 218 s of the 494 s suite, while a fixture under 5 KB costs about 50 ms. The threshold is the JavaScript runner's cap on running a script (`BEHAVIOR_MAX_LENGTH`), and spares every file fixture but three 40 KB HTML pages.
  - **Deeper than the stack**: a stage that runs out of stack (a `RangeError`, or a parser's own `Not enough stack space` refusal or parse error) snapshots `overflows the stack`, never the offset or the engine's wording, and the source is held to no relation.
  - **JSON fixtures**: `fixtures/json/<name>/index.json` is one input to `specCases/json/invariants.spectest.js`, which snapshots its minified text in the fixture's `snapshot.md`. The URLs a build reads from it as a web manifest are listed in the test.
  - **JSX fixtures**: `fixtures/jsx/<name>/index.jsx` and `fixtures/tsx/<name>/index.tsx` are inputs to `specCases/jsx/invariants.spectest.js`, which snapshots the tree `parseProgram` writes with `jsx: true` (and `typescript: true` for `tsx`) or the errors of a fixture named `invalid-*`. It snapshots the minified and beautified prints too, which `test/helpers/syntaxInvariants/treePrints.js` holds to the source's tree, idempotence and source maps, as it does TypeScript's, and the calls `jsxPlugin` turns elements into, in both runtimes, which it compares with Babel's (`test/helpers/babelJsx.js`); a fixture named `calls-*` is about them. The tree is held to `spans`, `slices` and `purity`, and compared with acorn-jsx's, or typescript-eslint's for `tsx`. With `typescript: "strip"` a `tsx` fixture must blank into JSX that reads as the same tree.
  - **TypeScript fixtures**: `fixtures/typescript/<name>/index.ts` is one input to `specCases/typescript/invariants.spectest.js`, which snapshots the tree `parseProgram` writes with `typescript: true`, held to `spans`, `slices` and `purity` and compared with typescript-eslint's (`helpers/typescriptEstree.js`; the fixtures either refuses are listed in the test). It snapshots the tree's `beautify` and `minify` prints, which must read back as the same tree, print again as themselves, strip to the same JavaScript, map each name to itself (relation `full print` in `expected.json`) and be read by typescript-eslint. With `typescript: "strip"` it snapshots the tree and the JavaScript it blanks into, or the errors it is refused with, and compares the tree with the tree of Node.js's `module.stripTypeScriptTypes` output read as JavaScript (where Node.js has that API); where Node.js refuses the source, the parse must refuse it too, with `unsupported-typescript-syntax` exactly where Node.js says the syntax is not supported. An `expected.json` entry `{ "relation": "node", "why" }` excuses a fixture whose tree must differ, such as one where Node.js writes no valid JavaScript. On every Node.js version, each fixture blanked as `lib/typescript/blankTypeScript.js` blanks it must read as JavaScript into the same tree. The parse itself is held to `spans`, `slices` (each cut short too, inside a type as well), `purity` and `type ranges` (`helpers/syntaxInvariants/typescript.js`: what was skipped lies in the source, and blanking changes nothing outside it and keeps every offset and line). The blanked JavaScript, which a build goes on to print, is held to everything a JavaScript fixture is, its tokens and prints snapshotted beside the tree.
  - **Inline inputs**: every unit test reads each source a syntax entry point takes with `fixture()`; JSON sources sit under `fixtures/json/<name>/index.json`, which no invariants runner reads. `yarn lint:syntax-test-inputs` (part of `yarn lint`) fails on a string or template literal, or an expression building one, given as the source to an entry point (`parseA*`, `parseProgram`, `process`, a minimizer's assets, …) or to a local helper that hands it on to one. It follows a source through names, renamed imports, `for…of` rows (destructured too), `Object.entries`/`values`/`keys` tables and computed lookups. It has no escape hatch: what a test expects, the arguments of string helpers such as `escapeText`, a preparsed tree and what `fs` or `path` return are not sources; an input built at a size goes in a `fixture.js` `source()`.
  - **Fuzzing**: `specCases/fuzz.spectest.js` (`yarn test:fuzz`) joins random sequences of the language's pieces into sources with [fast-check](https://fast-check.dev/) (`helpers/syntaxFuzz.js`) and holds each to the same relations, shrinking a failure to its shortest source. CI's `spec` job replays one fixed seed, 1,000 sources per language; the `Fuzz` workflow searches a random seed every third day at 20,000, and runs a `<lang>-programs` job per language from its [generator suite](#speccases), at 2,000 programs of each kind or 1,000 documents (`js-fuzz`, `syntax-fuzz` for CSS and HTML in Chrome, `markdown-fuzz`, `xml-fuzz`), prints it, and searches on past each failure for up to 5 distinct findings (`FUZZ_FINDINGS`), each a relation and preset or a crash no earlier one named. A scheduled run files every language's findings in one report: a comment on the oldest open `Fuzz` issue the workflow filed, or a new `Fuzz: syntax invariants` issue when none is open. Each finding shows the shrunk source, each broken relation's repro and, for a printer relation, what that preset printed once and again: again by the pass the relation ran (`compressed` for `second pass`, `mangled` for a rename), else a plain reprint. Replay one with `FUZZ_SEED=<seed> FUZZ_RUNS=<runs> FUZZ_FINDINGS=<findings> yarn test:fuzz --testNamePattern="^fuzz <lang> " --testTimeout=3000000`, with `FUZZ_SIZE=max` too for a language the workflow sets it for. A source joins at most ten pieces; `FUZZ_SIZE=max` joins up to 32, which the workflow sets for every language but JavaScript, where a longer source seldom parses. A shrunk failure becomes a fixture here, failing until the fix; a finding that is no bug goes in the test's `known` list with its `why`.

#### Snapshot entries

Every value an invariants runner snapshots goes in the fixture's own `snapshot.md`, one section per entry: a `## <test>: <label>` heading (`## parses: errors`, `## prints {"mode":"minify"}: code`) and the value as written, in a code fence longer than any backtick run in it. `snapshotEntries` in `helpers/fixture.js` reads and writes the file and counts into Jest's summary, so `-u` and `--ci` behave as for any snapshot:

- `-u` writes changed and new entries and removes those no test writes any more; under `-t` it keeps the entries of the tests it skipped.
- `--ci` fails on a changed, new or stale entry; a run without either writes new entries only.
- The file is Markdown, not Jest's `.snap`, as `-u` deletes a `.snap` file no test file maps to. Prettier and cspell leave it out, and git keeps its line endings.

Values containing control characters other than tabs and line feeds, or lone surrogates, escape those characters inline as `\r`, `\f`, `\u0000` and similar escapes; literal backslashes in those values become `\\`. Quotes, indentation and line feeds stay as written. Ordinary text stays as written.

An empty value is not written: a missing entry reads as empty, and a value that becomes non-empty fails `--ci` as a new snapshot. Nor is a value repeating a default entry: a `parse.json` run's `tokens`, `tree` or `errors` equal to `tokenizes: tokens`, `parses: tree` or `parses: errors`, and a print's `code` equal to the first print's. Each tree line also checks that the reads it leaves out (`range`, `loc`, `source`, `childCount`, and `startOf`/`endOf` of each part) agree with the ones it shows. One label means the same thing in every language:

| Label       | Written by                        | Holds                                                    |
| :---------- | :-------------------------------- | :------------------------------------------------------- |
| `tokens`    | `tokenizes`, a tokenizer run      | the [token line](#token-lines)                           |
| `tree`      | `parses`, a parse run             | the [tree lines](#tree-lines)                            |
| `errors`    | `parses`, `blanks`, a parse run   | the parse errors, `severity[start,end]:code` each        |
| `estree`    | a JavaScript `parse` run          | the ESTree object `parse` returns                        |
| `answer`    | an HTML attribute-value run       | what the value parser returns, as JSON                   |
| `visits`    | a print with `visit`              | the visit log                                            |
| `callbacks` | a run with `"visit": true`        | the callbacks the entry made                             |
| `code`      | `prints`, TypeScript's `blanks`   | the printed code, then what the print returned beside it |
| `check`     | a run or print with `check`       | what the `check` export returns, as JSON                 |
| `offers`    | a print with a recording renderer | what the renderer was offered                            |

A value whose code threw holds `throws: <message>` under the label it would have had.

#### Tree lines

Each `tree` entry writes one node per line, in every language (`writeSyntaxTree` in `helpers/fixture.js`), reading it through the language's `A` for every member of its enums:

```text
Stylesheet[0,47]
  rules[0]: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="color" important name[2,7] value[8,11]
      value: Ident[8,11] value="red"
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="a"
      init: Literal[6,10] raw="/r/g"
```

- `field[i]: ` (or `field: ` for a field holding one node) says which field of the parent holds the node; the fields go in the order their first nodes start, each keeping its own order (an HTML tree's is the DOM's). Children no field holds follow, unlabeled. `null` is a hole, such as an array pattern's.
- `Type[start,end]`: the `NodeType` name and its range, UTF-16 offsets, end exclusive.
- `name=` and `value=`: what `A.name` and `A.value` answer, as JSON and a bigint with `n`; absent where empty, and for a RegExp, which `raw` spells, as its value depends on what the running Node.js can build.
- A bare word is a set `Flag`.
- `part[start,end]` is a `Part`'s range; `part="text"` a `Part` with text but no range, such as JavaScript's `kind`, `operator` or `sourceType`.

#### Token lines

Each `tokenizes` snapshot of `specCases/<lang>/invariants.spectest.js` (and a `parse.json` run naming the tokenizer) is one line of entries separated by spaces, in the order the tokenizer reads them:

- `kind[start,end|start,end…]flag`: a token. The first pair is the whole token; each further pair is a part of it, in the order the tables below give. Offsets are UTF-16 indexes into the source, end exclusive; `-1,-1` is a part the token lacks.
- `severity[start,end]:code`: a parse error (`error` or `warning`), written where the tokenizer raises it, before the token it ends up in.
- `end=<offset>`: where reading stopped, always last.
- A part or flag is written only where the source spells it: CSS `integer` / `number` and the id `#`, and the doctype `!`, have no range.
- The helpers: `tokenText` and `commentText` in `helpers/fixture.js` for every language, `markupTokenLine` there for HTML and XML, `tokenLine` in `specCases/css/invariants.spectest.js` and in `helpers/javascriptInvariants.js`.

CSS (`parser.tokenize`; kinds are `TokenType` names, kebab-cased):

| Entry                        | Pairs after the whole token                          | Flag                                      |
| ---------------------------- | ---------------------------------------------------- | ----------------------------------------- |
| `comment[…]/*`               | text inside `/*` `*/` (to the end if unclosed), `/*` | the opener                                |
| `string[…]`, `bad-string[…]` | text inside the quotes (to the end if unclosed)      |                                           |
| `url[…]`                     | contents inside `url(` `)`                           |                                           |
| `function[…]`                | name before `(`                                      |                                           |
| `at-keyword[…]`, `hash[…]`   | name after `@` or `#`                                | `#`: the hash would start an identifier   |
| `number[…]`                  | none                                                 | `integer` or `number` (CSS Syntax §4.3.3) |
| `percentage[…]`              | number before `%`                                    | `integer` or `number`                     |
| `dimension[…]`               | number, unit                                         | `integer` or `number`                     |

HTML and XML (`parser.tokenize`, `parser.tokenizeXml`; an attribute comes before the tag it is in):

| Entry           | Pairs after the whole token                                                                            | Flag                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| `text[…]`       | none                                                                                                   |                                                        |
| `open[…]`       | name, then the `/` of `/>`                                                                             | `/`: self-closing                                      |
| `close[…]`      | name                                                                                                   |                                                        |
| `attr[name\|…]` | the first pair is the name, not a whole token; value, opening quote, closing quote (only where closed) | the quote, `"` or `'`                                  |
| `comment[…]`    | text, opener                                                                                           | the opener: `<!--`, `<!`, `<?`, `</`, `<`, `<![CDATA[` |
| `doctype[…]`    | name, public id, system id, and in XML the internal subset                                             | `!`: force-quirks                                      |

JavaScript (`parser.Parser.tokenizer`; kinds are token type labels, such as `name`, `num`, `string`, `regexp`, `template` and each punctuator or keyword itself):

| Entry                      | Pairs after the whole token                                                                                                                         | Flag                                                                                |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `string[…]`                | text inside the quotes                                                                                                                              | `=` and its value as JSON                                                           |
| `regexp[…]`                | pattern, then the flags (only where there are any)                                                                                                  | `=/pattern/flags`                                                                   |
| `privateId[…]`             | name after `#`                                                                                                                                      | `=` and the name as JSON                                                            |
| any other token            | none                                                                                                                                                | `=` and its value where it differs from its text (`0b1` is `=1`, a BigInt ends `n`) |
| `comment[…]`               | text, opener                                                                                                                                        | the opener: `//`, `/*`, `<!--`, `-->`, `#!`                                         |
| `error[pos,raisedAt]:code` | where the tokenizer threw, coded by `parser.parseErrorCode`; `end=` is then `pos`, and a throw without a position reads `throws: <message>` instead |                                                                                     |

### `harness/`

- **Purpose**: What runs the suites, as opposed to what they test. Jest's lifecycle (`globalSetup.js`, `globalTeardown.js`, `setupTestFramework.js`), the `patch-node-env.js` test environment, `runtimeCrashReporter.js`, the case `runner/`, the `snapshot/` resolver and matchers, `benchmark/`, and `runtimes/`.
- **`runtimes/`**: The preload and setup files that let jest run under a non-Node runtime — `bun-preload.js` and `bun-sandbox-setup.js` for `yarn test:bun`, `deno-worker-setup.js` and `deno-import-map.json` for `yarn test:deno`. Wired in through `jest.config.js` and the `test:base:bun` / `test:base:deno` scripts.
- **Not helpers**: a reusable assertion or fixture belongs in `helpers/`; `harness/` is only for machinery the test runner itself loads.

### `helpers/`

- **Purpose**: Utility functions and scripts to assist in testing.
- **Usage**: Provides reusable functions for mock data generation, cleanup, and assertions.

### `hotCases/`

- **Purpose**: Focuses on Webpack’s Hot Module Replacement (HMR) functionality.
- **Usage**: Ensures live reloading and hot updates work correctly.
- **Every HMR change is covered twice**: a case for the default output (JSONP on `web`, `require` on `node`, `importScripts` on `webworker`) and a twin under `hotCases/esm-output/` with `output.module: true` and `chunkFormat: "module"`. The ES module hot update wraps runtime code in a function, so it breaks in ways the default output never shows. A Worker twin there needs `publicPath: "auto"`: a Node ES module worker can't import the harness's `https://` default.

### `devServerCases/`

- **Purpose**: Proves Hot Module Replacement (HMR) works where users meet it: each case builds an app, serves it with a real webpack-dev-server and opens it in Chrome. `hotCases/` drive the HMR runtime directly in jsdom; these go through the dev server's own client.
- **Usage**: `WebpackDevServer.longtest.js` runs every `<group>/<case>/` holding a `test.config.js`, from Node.js 22.15 up. A case has a `webpack.config.js` (the runner sets `context`, `output.path` and the dev server plugin), its sources and a `test.config.js` with `devServer` options, a `page` served at `/` (left out, the runner's default page loads `/main.js`; `page: undefined` serves the build's own `index.html`), and `steps`. The first step loads the page; each later one writes its `edit` and waits until the page shows its `expect` checks (an element's text or a computed style) and the error `overlay`. `update: "hot"` or `"reload"` says how the page took the edit, read from a marker on `window` that survives an in-place update but not a reload. A timeout quotes what the page logged; `devServer: { client: { logging: "verbose" } }` makes that tell more.

### `hotPlayground/`

- **Purpose**: A hand-driven counterpart to `hotCases/` — those assert what an update does, this one lets you watch it happen in a browser. One panel per module type and ECMAScript form: an html entry, CommonJS, CSS, CSS modules, JSON via an import attribute, all three asset types, async and source-phase WebAssembly, `import defer` and an async chunk, plus a panel driving the HMR API itself (`data`/`dispose`, `addStatusHandler`, `check`, `invalidate`). Nothing here runs in CI.
- **Usage**: `yarn playground` serves it on `http://localhost:8080` with hot reloading on; edit any file and watch the page. See `test/hotPlayground/README.md` for what each file demonstrates.

### `sizeCoreReports/`

- **Purpose**: Whole applications for `yarn test:size` ([below](#codesizetestcasessizejs)), whose report gives each one's total download in a **Sample apps** table.
- **A case** is a directory with a `webpack.config.mjs` (or `.js`; an array builds one compiler per entry, each reported on its own row) and, optionally, an `options.mjs` whose exported `setup()` runs first to generate or install its sources (into `generated/`, which git ignores). The harness sets only `context`, `output.path`, `mode: "production"` when unset and quiet logging; everything else is the application's own configuration.
- **Today**, each target with script (or CommonJS) and ES module output (`-esm`):
  - `web`: `react-100`, `react-1k`, `react-5k` and `react-1k-esm`, React apps of that many components (lazy routes, CSS modules, JSON, SVG) from the `realistic-app` benchmark's generator (`test/harness/benchmark/create-app.mjs`).
  - `node`: `node-ssr` and `node-ssr-esm`, that app rendered on the server by an `http` server with `react-dom/server` (`test/harness/size/create-server.mjs`).
  - `webworker`: `webworker` and `webworker-esm`, a message loop lazily loading 40 data tasks built on `lodash-es` and `date-fns` (`test/harness/size/create-worker.mjs`).
  - `library`: one small library built once per `output.library.type`, the types read from the schema.

### `specCases/`

- **Purpose**: Holds the runners for specification-conformance suites, the fuzzers and each language's fixtures runner.
- **Files**:
  - `<lang>/invariants.spectest.js` — `yarn test:unit:invariants`: every fixture of `fixtures/<lang>/`, snapshotted and held to the syntax invariants
  - `test262.spectest.js` — `yarn test:test262 --parts=3`: defined whole, its ~175k tests overflow Jest's stack, so it always runs in [parts](#splitting-one-file-across-workers), as CI does
  - `test262-library.spectest.js` — `yarn test:test262-library --parts=3`: test262 outside `test/language`, always in parts too
  - `test262-parser.spectest.js` — `yarn test:test262-parser`
  - `html5lib.spectest.js` — `yarn test:html5lib`
  - `syntaxEquivalence.spectest.js` — `yarn test:syntax-equivalence`
  - `cssParsing-webpack.spectest.js` — `yarn test:css-parsing`
  - `xmlconf.spectest.js` — `yarn test:xmlconf`
  - `minify-corpora.spectest.js` — `yarn test:minify-corpora`; CI runs it in three [parts](#splitting-one-file-across-workers), each claiming the next 100 sources of a group no other part took, and the last part to finish checks no table entry went unmet
  - `fuzz.spectest.js` — `yarn test:fuzz`: random pieces of every language, held to the invariants its fixtures are held to
  - `js-fuzz.spectest.js` — `yarn test:js-fuzz`: programs from `test/helpers/jsFuzzProgram.js`, in the sloppy ES5 terser's ufuzz writes, in modern syntax, as modules importing a fixed `dep` and as webpack-shaped bundles, minified under ufuzz's option sets, webpack's and random ones; the parser is held to acorn's tree on each program and output, the printer to the tree it read and to its own output, each output to what its program prints and exports, the default set's source map to its output and source, and the output to what it prints minified again. A second generator writes programs of small helpers, with no guard opening them, called from before and after their declarations and sharing few names: what the minifier moves and inlines. The first generator includes rest forwarding, mapped arguments, iterator and generator completion, parameter and class scopes, coercion hooks, optional and logical references, private brands, promise resolution, and statement folds. Needs no submodule; `JS_FUZZ_SEED=<n>` replays one seed, `JS_FUZZ_SEED=random` runs a new one named in the test's title, `JS_FUZZ_PROGRAMS` sets the programs per seed, `JS_FUZZ_FINDINGS` how many failing ones a seed reports (default 1), and `JS_FUZZ_RANDOM_OPTION_SETS` sets how many random minifier option sets each generated program runs under. For a bounded behavior run, use `JS_FUZZ_SEED=20261214 JS_FUZZ_PROGRAMS=20 JS_FUZZ_RANDOM_OPTION_SETS=2 yarn test:js-fuzz --runInBand -t 'should parse, print and minify what each program'`; the title filter excludes the independent require-call and regular-expression checks.
  - `xml-fuzz.spectest.js` — `yarn test:xml-fuzz`: XML documents from `test/helpers/xmlFuzzDocument.js`, with XML declarations, DOCTYPE declarations, namespaces, comments, processing instructions, CDATA, references and deeply nested elements. Each generated document is held to `test/helpers/syntaxInvariants/xml.js`, including idempotence by default; set `XML_FUZZ_CHECK_IDEMPOTENCE=0` to disable idempotence checks. A finding is cut down and reported, up to `XML_FUZZ_FINDINGS` per seed (default 3). `XML_FUZZ_SEED=<n>` replays one seed, `XML_FUZZ_SEED=random` runs a new one named in the test's title, and `XML_FUZZ_INPUTS` sets the inputs per seed.
  - `markdown-fuzz.spectest.js` — `yarn test:markdown-fuzz`, on Node.js 22 and newer, which only the `Fuzz` workflow runs: CommonMark and GFM documents from `test/helpers/markdownFuzzDocument.js`, with nested lists and quotes, lazy lines, tables, task items, footnotes, references, code, HTML and every inline. Each is held to `test/helpers/syntaxInvariants/markdown.js`; a CommonMark one also to micromark and commonmark.js, a finding being what both read or render apart from webpack, as either alone has defects of its own. A GFM document has no second reference, so only the invariants hold it. A finding is cut down and reported, up to `MARKDOWN_FUZZ_FINDINGS` per seed and dialect (default 3). `MARKDOWN_FUZZ_SEED=<n>` replays one seed, `MARKDOWN_FUZZ_SEED=random` runs a new one named in the test's title, and `MARKDOWN_FUZZ_INPUTS` sets the inputs per seed
  - `lazy-barrel-fuzz.spectest.js` — `yarn test:lazy-barrel-fuzz`: projects from `test/helpers/lazyBarrelFuzzProject.js` shaped like a `"sideEffects": false` package, an index barrel over leaves and helpers, with app files requesting names through re-export chains. Each bundle's output is held to the build without lazy barrel, and its provided exports and bundle to the builds reading one source file late and reading each file after a random delay. `LAZY_BARREL_FUZZ_SEED=<n>` replays one seed, `LAZY_BARREL_FUZZ_SEED=random` runs a new one named in the test's title, and `LAZY_BARREL_FUZZ_SEEDS` sets the seed count.
  - `syntax-fuzz.spectest.js` — `yarn test:syntax-fuzz`, which only the `Fuzz` workflow runs: stylesheets from `test/helpers/cssFuzzStylesheet.js`, built from mdn-data's property, at-rule, descriptor and selector grammars, and documents from `test/helpers/htmlFuzzDocument.js`, built from webref's element lists and the attribute tables in `lib/html/data.js`, with those stylesheets in `<style>` and `style=""`. Each input is held to the syntax invariants and, in the Chrome `launchBrowser` starts, the HTML parser's tree to the browser's, each print's DOM facets and computed styles to its source's under the equivalence suite's option sets, and a beautified stylesheet's CSSOM to its source's. A finding is cut down, its letters spelled `a` and digits `0` where it still breaks, and reported. Each open defect is a `syntax-fuzz-*` fixture whose `expected.json` files every relation its input breaks; the browser's (`styles`, `facets`, `cssom`, `dom`) are read only here, where each such fixture is replayed in Chrome, and a seed's finding is known while one of those fixtures files its relation under its preset. `SYNTAX_FUZZ_WRITE=1` writes each new finding as one, to be renamed and explained. The last test counts, per function named by what holds it, the lines of the CSS and HTML `syntax-tokenizer.js`, `syntax-parser.js` and `syntax-printer.js` no generated input reached, and fails where a count moved from `syntax-fuzz.unreached.json`: up, extend a generator to reach the new code; down, re-record with `SYNTAX_FUZZ_UPDATE=1`. It counts only over a run whose seeds all finished and cut nothing down, since a shrink fills caches a later input would have filled. `SYNTAX_FUZZ_SEED=<n>` replays one seed, `SYNTAX_FUZZ_SEED=random` runs a new one named in the test's title, `SYNTAX_FUZZ_INPUTS` sets the inputs per seed, and `SYNTAX_FUZZ_FINDINGS` stops a seed after that many findings; the first two skip the coverage test.

### `statsCases/`

- **Purpose**: Tests focused on Webpack’s statistical outputs.
- **Usage**: Verifies correct bundle sizes, dependencies, and optimizations.

### `templates/`

- **Purpose**: The suite drivers — `TestCases.js`, `ConfigTestCases.js`, `HotTestCases.js`, `WatchTestCases.js` — each exporting `describeCases(config)`.
- **Usage**: The `*.test.js` / `*.basictest.js` / `*.longtest.js` files at the top of `test/` are thin shims that call `describeCases` with one suite's options, so one driver serves every variant (targets, devtools, cache modes). Jest parallelizes per file, which is why the variants stay separate files rather than being folded into one.
- **Variants**: `variants.js` holds the option sets the `TestCases*` and `HotTestCases*` shims run under, re-exported from each driver as `variants`. Add a variant by adding an entry there and one shim naming it — the shims stay separate files because jest parallelizes per file.
- **Minimized runs**: `WEBPACK_TEST_MINIMIZE=1` makes every driver turn `optimization.minimize` on, so each case's own tests run on output minimized by webpack's default minimizer and JavaScript printer. A case's own `minimizer` is kept. CI's `minimize` job runs every `*TestCases*` suite this way.
- **Note**: `templates/` is a sibling of the case directories it runs (`cases/`, `configCases/`, `hotCases/`, `watchCases/`), so a driver resolves paths from the shared `test/` root via `testRootDirectory` (`path.join(__dirname, "..")`), never against `__dirname`.

### `typesCases/`

- **Purpose**: Type-checking tests, likely for TypeScript integration.
- **Usage**: Ensures proper type definitions and compliance.

### `unitCases/`

Keep language inputs in `fixtures/<language>/`, with cross-language licenses in `fixtures/_shared/`.
Keep API-specific input files in a directory beside their `*.unittest.js` suite.
Shared compiler, watch, build-dependency and CLI inputs live in `helpers/`.
Generate repetitive module graphs in memory, and put temporary projects and build output under `test/js/`.

- **Purpose**: Contains `*.unittest.js` unit tests for various functionalities.
- **Usage**: Ensures individual modules and functions work as expected.
- **`*.nodetest.js`**: unit tests holding a reimplementation of a Node.js API (`lib/util/path.js`: `path`, `url.pathToFileURL`, `url.fileURLToPath`) to the running Node.js: every short input, a seeded fuzz and the cases recorded in `unitCases/path/cases.json`. They need the latest LTS, so `yarn test:node` runs them in CI's `node` job alone, not in `unit`, Bun or Deno; the `unittest.js` beside one holds the same code to the recorded cases on every Node.js version. Re-record those with `node test/unitCases/path/record.js` on the latest LTS when a release changes what it returns.
- **Layout**: the syntax tests sit in one folder per language — `javascript/` (`tokenizer`, `parser`, `scope`, `printer`), `css/` and `html/` (`tokenizer`, `parser`, `printer`), `xml/` (`printer`) and `json/` (`printer`, `web-manifest`). A printer's file holds both of its modes and the language's minifier, which drives the printer in its `minify` mode. The tests of the `tooling/` scripts sit in `tooling/`. The rest, webpack's own classes such as `JavascriptParser`, stay at the top level.

### `watchCases/`

- **Purpose**: Tests for Webpack’s watch mode functionality.
- **Usage**: Ensures file changes trigger correct rebuild behavior.

### `CodeSizeTestCases.size.js`

- **Purpose**: Measures how large the code webpack generates is, so a change to `lib/` that grows (or shrinks) every bundle is visible.
- **Usage**: `yarn test:size` builds every `configCases/` case, plus every application in [`sizeCoreReports/`](#sizecorereports) (reported as `apps/<case>`) — one plain Node.js process, outside jest, no worker pool — and writes a JSON report of what each case emitted: the raw, gzip, brotli and zstd size of every asset, plus a per-runtime-module breakdown (total bytes over the suite, how many cases emit it, the biggest single instance) — which is what shows _which_ runtime grew, which is no longer emitted at all, and which one is simply large. The CI job (`.github/workflows/code-size.yml`) compares the report against the one `main` last uploaded, posts it as a pull request comment (updated in place on every push) and repeats it in the job summary.
- **What the comparison shows**: how many cases, runtime modules and assets are changed / new / deleted / unchanged, then **one row per changed asset** — raw before → after, and the percentage each of gzip, brotli and zstd moved. A suite-wide total is deliberately not reported: a single number over 1400 cases hides which file moved, which is the only actionable part. The applications are the exception: a **Sample apps** table gives each one's whole download (gzip and raw, summed over its assets), which per-asset rows hide once code moves between chunks; only new, changed and deleted apps are listed open, unchanged ones folded below. With no baseline to compare against, the same table ranks the biggest assets instead.
- **It never fails.** There is nothing to assert here and no size budget to breach: a growing bundle is information, not a defect. Cases whose expected result _is_ a build error emit nothing and are reported as such, with the reason, rather than counted as failures.
- **Options**: `--output <file>` (report path), `--baseline <file>` (report to compare against), `--summary <file>` (append the markdown comparison, e.g. `$GITHUB_STEP_SUMMARY`), `--filter` / `--negative-filter` (regexps matched against `<category>/<case>`, also read from `FILTER` / `NEGATIVE_FILTER`).
- **Note**: the cases are built with the defaults a user gets — minification on, no `output.pathinfo` — not with the `ConfigTestCases` ones. Needs Node.js >= 22.15 for zstd.

### `MemoryLimitTestCases.test.js`

- **Purpose**: Checks heap growth while bundling seven generated JSON modules.
- **Usage**: Creates one small and six large files with nested objects and coordinate arrays in a temporary project. Fixture generation and garbage collection precede the heap baseline; a development build must stay within 250 MiB of heap growth. The compiler closes and the temporary project is removed after the test. Run with `yarn test:base --runInBand --testPathPatterns=MemoryLimitTestCases.test.js`.

### `unitCases/BannerPlugin.unittest.js`

- **Purpose**: Tests Webpack’s `BannerPlugin` functionality.
- **Usage**: Ensures that the plugin correctly adds banners to the bundled files.

## Writing a test

**Behavior across rebuilds is a `watchCases/` case, never a unit test calling `compiler.run` in a loop** — `output.clean`, HMR update files, caches, anything one build leaves for the next. Each numbered step directory is one rebuild; its tests read `WATCH_STEP`, `STATS_JSON` and `COMPILER`, and the config can read the step from `test/helpers/currentWatchStep`. What the output can't show (which files a plugin touched) is recorded by a plugin in the config, which pushes a `compilation.errors` entry when it differs (`watchCases/clean/removed-assets`). A step needing time to pass waits in its own `it` with a longer timeout (`watchCases/clean/hot-update-slow-rebuild`).

Watch tests compare assets and diagnostics with a fresh, uncached build, check
graph invariants and verify that fresh dependencies remain watched. Cached builds
may retain extra resolution probes, and a watched directory covers its contents.
Set `strictWatchDependencies: true` to require identical dependency sets in a
fixture whose dependencies do not depend on build history. Keep runtime assertions; any `skipFreshAssetContent`,
`skipFreshWarnings` or `skipFreshCompilation` exception needs a reason in
`test.config.js`. See [the watch dependency fixture](../test/watchCases/cache/watch-dependencies/)
for examples.

A watch rebuild either reuses the previous module graph or logs why it rebuilt it. Pin that per step with `moduleGraphReuse` in `test.config.js`: `{ 1: true, 2: "a file was removed" }` requires a reused graph in step 1 and that fallback reason in step 2. A step the watcher split across two builds is not checked. Run with `WATCH_GRAPH_REUSE_REPORT=<file>` to append every build's outcome to that file and see which fallback reasons the suite reaches. A case applying each step as an HMR update to one runtime takes its `test.config.js` from `test/helpers/hmrWatchTestConfig` ([example](../test/watchCases/cache/incremental-hmr-edits/)).

**Snapshot printed code; assert everything else.** When the thing tested _is_ generated output — bundles, minified CSS/HTML, serialized ASTs, stats text — use `toMatchSnapshot()`, not `expect(...).toBe(...)` on fragments (which pins one substring and ignores every other byte). For behavior, invariants, equivalences and error paths use explicit `expect`s; a snapshot there only records what happened to be true. Never snapshot a value some machine can't produce (a snapshot skipped without an optional browser or native binary is reported obsolete and fails the run there), and keep control characters out of snapshots (one NUL makes git treat the file as binary and hide its diff).

## Example Test Case Structure

Many Webpack tests simulate small projects that are compiled during the test run.

For example, a configuration test may look like:

test/configCases/entry/simple/
index.js
webpack.config.js
expected.txt

Explanation:

- index.js – entry file for the test project
- webpack.config.js – configuration used by webpack
- expected.txt – expected output or snapshot comparison

During the test run, webpack compiles this project and compares the result with the expected output to ensure behavior remains consistent.

## Testing Framework

- **Jest** is used for running tests.
- Snapshots help maintain consistency in output.
- Unit tests verify individual module functionality.
- Integration tests ensure multiple components work together.

### Splitting one file across workers

Jest runs each file in one worker, so a long suite in one file leaves the runner's other cores idle. `--parts=<n>` (read by `jest.config.js`) runs each matched file that `PARTED_FILES` in `test/helpers/testParts.js` lists in `n` workers at once, as `n` projects whose coverage merges as usual, and every other file once, in part 1 (`test/harness/partsSequencer.js`); global setup and teardown run once. A file splits its own work with `test/helpers/testParts.js`: `isInPart(key)` tells whether this part runs the work named `key`, by a hash of the name, so nothing to measure or store; `claimInPart(key)` gives the work to the first part that asks, so a part that ends early takes more and the parts end together even where costs vary; and `currentPart()` returns `[part, parts]`, e.g. to run a check once in part 1. Without the flag, or in a file `PARTED_FILES` doesn't list, a file is one part and runs everything, so a file that starts using the helper joins the list. `test:unit:invariants`, `test:basic` and `test:bun` pass `--parts=8`, which splits each language's `invariants` suite, `ConfigTestCases`, `ConfigCacheTestCases` and the two watch suites (a config category with numbered cases such as `0-create-dll` stays in one part, as later cases load what earlier ones built); `test:integration`, `cover:integration` and `test:integration:a` pass `--parts=2`, and a `--parts` you add overrides it; elsewhere pass the flag where it runs listed files — e.g. CI's `yarn cover:spec --parts=auto --maxWorkers=100%`, where `auto` takes one part per core, capped at one per 3.5 GiB of memory (`PART_MEMORY` in `jest.config.js`) so a runner with many cores and little memory doesn't swap, and `100%` one Jest worker per core, as Jest's default leaves one core idle. CI's `spec` job also runs the XML suite, which doesn't split, so part 1 runs it whole.

### Coverage counters

A run with `--coverage` instruments `lib/`, `hot/` and `tooling/` with `test/harness/coverageTransform.js`: istanbul decides what is counted, as in Jest's own transform, and each counter becomes a store in one array of bytes per file. It covers the same statements, functions and branches in about half the time; a count says how many test files reached a place, not how often it ran.

### Suites that drive a real browser

`unitCases/ProfilingPlugin.unittest.js`, `unitCases/harness/behavior-{css,html,xml}.unittest.js`,
`specCases/{css,html,xml,markdown}/invariants.spectest.js` (on a fixture marking `"behavior": true`),
`specCases/syntaxEquivalence.spectest.js` and `WebpackDevServer.longtest.js`
launch a browser through `test/helpers/launchBrowser.js`,
which drives all three engines with `playwright-core`.
**A browser that will not launch fails the suite — it is never skipped**, so no
environment can report these checks as passing without having run them. The
helper only launches the builds playwright-core pins (Chrome for Testing for
Chrome), never the machine's own Chrome, which moves with the machine rather than
the lockfile: run `yarn setup:browsers chrome` first, or set
`CHROME_EXECUTABLE_PATH` to point at another binary.

`syntaxEquivalence.spectest.js` is the one that reads more than one engine:
`EQUIVALENCE_BROWSER` takes `chrome`, `firefox` or `webkit`, or a list of them
that gives each part of a [`--parts`](#splitting-one-file-across-workers) run its
own engine. Parts sharing an engine split its tests, so CI runs one job per engine,
setting `EQUIVALENCE_BROWSER` to that engine beside `--parts=auto`: a runner loss
still identifies the affected engine.
Fetch the browser first — `yarn setup:browsers` (all three,
or name one; `--with-deps` also installs the system libraries Firefox and WebKit
need) — which installs into playwright's own cache (`PLAYWRIGHT_BROWSERS_PATH`,
defaulting to `~/.cache/ms-playwright` on Linux). Firefox and WebKit are
playwright's own builds of those engines, patched for automation, so
`FIREFOX_EXECUTABLE_PATH` and `WEBKIT_EXECUTABLE_PATH` must point at such a
build, never a stock browser; Chrome is the stock Chrome for Testing, and
`CHROME_EXECUTABLE_PATH` takes any Chrome. It compares
effects, never CSSOM text: a stylesheet by the styles elements built from its
selectors compute, and where each one's `1lh` lands on the 1/64px layout grid
(a computed `line-height` serializes at six digits, which hides a rounded one),
at the widths its queries switch on; a page by its DOM and
its render, with the dark color scheme read through each frame's own. For XML
fixtures, the default print must build the same browser DOM, ignoring comments, attribute
order and the distinction between adjacent text and CDATA. The suite reports
how many XML sources the browser cannot parse; those are not compared. SVG
geometry rewrites are checked by the separate rendering relation. Media is
emulated on Chromium only, the engine the filed defects were measured on, so only
there is a stylesheet naming print also read under it. A defect only one
engine has is filed against it with a reason opening `<engine> only:` rather
than tolerated in all three, and each list must match exactly, so a defect the
engine fixes fails until its entry goes. A workaround in the suite's own code
gets the same treatment through a probe in `ENGINE_QUIRKS`.

Every engine is the build the lockfile pins: the ones the installed
`playwright-core` ships. Dependabot bumps it in a `browsers` group of its own, so
a new engine arrives in one pull request, and a defect or quirk it fixes fails
there rather than under unrelated changes.

`test:bun` and `test:deno` run the Chrome-driven unit suites and
`WebpackDevServer.longtest.js` too, on the same pinned Chrome, but none of the
`invariants` suites: Node.js alone holds webpack's syntax layers to those.

### Generated code is held to `output.environment`

No old browser runs in CI, so `test/helpers/ecmaConformance.js` asks the two
questions one would answer, over every `configCases` case in `ConfigTestCases`
and `ConfigCacheTestCases`. See that file for how it reads an environment.

- **Will it parse?** Always on: every runtime module a build renders is parsed
  against the environment it was rendered for.
- **Will it run?** `restrictEnvironment: true` in `test.config.js` removes from
  the bundle's realm what the target lacks, so webpack's guards are taken
  rather than stepped over. Web targets only.

Two more `test.config.js` fields: `ecmaConformance: true` widens the parse check
to every emitted asset, so the case's own sources are held to its
`output.environment` too, and
`ecmaConformanceExpected` declares findings deliberate as regexps, each with its
reason — one that stops matching fails the case.

### ESM output is held to what a foreign bundler reads

`test/helpers/analyzableConformance.js` walks every `output.module` case the way
another tool would: it takes the specifiers a lexer reports plus the
`new URL(…, import.meta.url)` names only an AST sees, follows the literal ones
from each entry, and asks two questions of what it reaches.

- **Does every chunk have a name someone else can follow?** A chunk only
  `__webpack_require__.e` reaches is a finding, unless the build recorded why it
  kept the runtime form — `performance.analyzableBailouts` reads the same
  reasons — or an `eval` devtool hid every specifier inside a string.
- **Does every name it writes exist?** A specifier naming a place inside the
  output that neither the assets nor the directory holds is a finding.

`analyzableConformanceExpected` in `test.config.js` declares findings deliberate
as regexps, each with its reason — one that stops matching fails the case.

Under `ecmaVersion/`, the `es5-*` cases cover one runtime-emitting feature each
(jsonp, `importScripts`, `require` and read-file chunk loading, workers and
asset urls, css, hot updates, wasm, the library wrappers, Module Federation,
the neutral platform);
`es-versions` sweeps every rung of the `esX` ladder; `environment-flags` turns
each flag off on its own against an otherwise current target, which a version
sweep cannot do; and `esm-environment` repeats both over ESM output.

### External test corpora

Upstream test suites webpack runs against but doesn't maintain — upstream's to change, ours only to pin.

Git submodules, all under `test/external/`, checked out on demand: `yarn setup` doesn't fetch them, and each CI job fetches only its own, one commit deep.

- `test/external/test262-cases` — [tc39/test262](https://github.com/tc39/test262); fetched by `test262`, `test262-library`, `spec`
- `test/external/html5lib-tests` — [html5lib/html5lib-tests](https://github.com/html5lib/html5lib-tests); fetched by `spec`
- `test/external/wpt` — [web-platform-tests/wpt](https://github.com/web-platform-tests/wpt); fetched by `spec`, `syntax-equivalence` (browsers)
- `test/external/css-parsing-tests` — [CourtBouillon/css-parsing-tests](https://github.com/CourtBouillon/css-parsing-tests); fetched by `spec`
- `test/external/xml-conformance-suite` — [lddubeau/xml-conformance-suite](https://github.com/lddubeau/xml-conformance-suite) (the W3C XML Conformance Test Suite); fetched by `spec`
- `test/external/terser` — [terser/terser](https://github.com/terser/terser), pinned to the installed `terser`'s version; fetched by `spec`
- `test/external/swc` — [swc-project/swc](https://github.com/swc-project/swc), read only under `crates/swc_ecma_minifier/tests`; fetched by `spec`
- `test/external/oxc` — [oxc-project/oxc](https://github.com/oxc-project/oxc), pinned to the installed `oxc-minify`'s release and read only under `crates/oxc_minifier/tests`; fetched by `spec`

```sh
git submodule update --init --recursive --depth 1   # check out the commits the repo pins
git submodule update --init --recursive --remote --depth 1 # move every pin to its upstream tip
```

Keep `--depth 1` (`wpt` alone is ~161k files). `--remote` changes the recorded commits, so `git status` shows the paths modified — commit that only once CI is green on them, or `git submodule update` back to the pins.

Two upstream corpora are vendored rather than pinned as submodules:

- `test/fixtures/javascript/_shared/acorn-corpus.json` — acorn's test suite — vendored because acorn's npm tarball ships no tests. `unitCases/harness/acorn-corpus.unittest.js` holds both webpack parser entry points to it and owns recording it (no generator script or `package.json` entry): it replays acorn's `test/tests*.js` against a recording driver, keeping sources and options but never expected trees, which come from acorn itself. Bumping the `acorn` devDependency moves the corpus; to refresh, clone acorn at the new version into `node_modules/.cache/acorn-<version>` and re-run with `WEBPACK_UPDATE_ACORN_CORPUS=1`. With that checkout present the run checks the vendored corpus against it; without it (CI, most machines) the corpus stands on the version it names, which the run pins to the installed acorn.

- `test/fixtures/markdown/_shared/markdown-corpus.json` records all 652 CommonMark 0.31.2 and 672 GFM 0.29.0.gfm.14 specification examples, including upstream-disabled task-list examples. `unitCases/harness/markdown-reference.unittest.js` checks their trees against micromark, their rendered HTML against the published examples, and HTML preservation through beautify, minify and copy. The corpus preserves input, published HTML, extension flags, section and line bounds; metadata pins source commits, source digests and the CC-BY-SA-4.0 licenses under `fixtures/markdown/_shared/`. Extraction only replaces upstream's arrow characters with tabs. Ordinary tests are offline. Named regression copies retain their example provenance in `test/fixtures/markdown/_shared/spec-regressions.json`. Published HTML checks enable each example's recorded extensions; the two upstream-disabled examples enable task lists. `test/fixtures/markdown/_shared/markdown-corpus-policy.json` records ten released-renderer differences (nested strong tags and FTP links), retaining both exact HTML strings and upstream provenance. Changed or stale policies fail. Native trees and printed HTML still use current micromark with the complete dialect.
- `test/helpers/markdownCorpus.js` owns recording and checking the Markdown corpus. To refresh, clone `commonmark/commonmark-spec` and `github/cmark-gfm` with `git -c core.autocrlf=false clone`, check out the revisions in `SOURCES`, and put them under `node_modules/.cache/<repository-name>-<revision>`. Then run `WEBPACK_UPDATE_MARKDOWN_CORPUS=1 yarn test:unit --testPathPatterns=harness/markdown-reference --testNamePattern="keeps every example"`. Available local checkouts are checked against the vendored data on ordinary runs; no checkout is required in CI.
- `test/fixtures/markdown/_shared/micromark-issues.json` lists the inputs of the micromark issues checked against webpack's parser, their sources under `_shared/micromark-issues/`. `unitCases/harness/markdown-issues.unittest.js` holds each to commonmark.js, or to its `webpackTree` where `difference` says why webpack disagrees. micromark misreads #162, #241, #245 and #266, so `test/helpers/markdownReference.js` compares those inputs, and their `verifiedPrints`, with commonmark.js instead.
- **Fresh comparisons with other Markdown parsers** (Node.js 22 or newer): run `yarn benchmark:markdown-tools:setup`, then `WEBPACK_MARKDOWN_ISSUES_LIVE=1 yarn test:base --testPathPatterns=harness/markdown-issues` for marked, ironmark and textlint. Add `WEBPACK_MARKDOWN_ISSUES_EXTERNAL=1` with `WEBPACK_MARKDOWN_ISSUES_CMARK` and `WEBPACK_MARKDOWN_ISSUES_MD4C` naming the `cmark` 0.31.2 and `md2html` 0.5.2 binaries, each built from its release tag with CMake.

`specCases/fuzz.spectest.js` also composes, for Markdown and beside its random pieces, up to three spec inputs with varying separators and line endings, then checks parser trees and rendered HTML against micromark. `FUZZ_SEED` replays a seed (default 7), `FUZZ_RUNS` sets cases per dialect (default 100), and fast-check shrinks failures. `FUZZ_FINDINGS` bounds distinct reports per dialect; `FUZZ_REPORT` writes JSON for the scheduled Fuzz workflow. Reports name the dialect, seed, shrink path, original input and minimized input. Promote both the original and minimized failures into named Markdown fixtures before fixing them. The comparison handles one verified micromark state bug: old paragraph-interruption state can carry into nested containers after paragraphs or indented code. The pinned cmark-gfm implementation confirms the native list structure. A fallback independently parses the exact prefix and suffix, requires whole-tree agreement, and uses those same pieces for exact HTML comparison. Definitions or footnote definitions anywhere, enabled frontmatter, and raw HTML in the prefix disable it. Raw reference parsing and rendering remain available unchanged. Named controls pin both native and raw reference behavior against the independent renderer; deliberately wrong code, text, list starts and checkbox states must still fail.

### Leak cases

`LeakConfigCases.leaktest.js` builds every `configCases/` case twice and closes the compiler. A rebuild must free the build before it while the compiler is still open, and a closed compiler must free every `Compiler` and `Compilation`, which a `WeakRef` checks after up to ten collections. `LeakWatchCases.leaktest.js` watches every `watchCases/` case through all its steps: the watching must then free every build but each compiler's last, and closing must free everything. `LeakHotCases.leaktest.js` builds every `hotCases/` case, `universal/` under the universal hot suite's target and the rest under the node hot suite's, through all their updates with `HotModuleReplacementPlugin`, advancing the update index without running bundles: every build but the last must be freed, then everything once closed. `LeakConfigCacheCases.leaktest.js`, `LeakWatchCacheCases.leaktest.js` and `LeakHotCacheCases.leaktest.js` repeat the config, watch and hot checks on the filesystem cache (`test/templates/` holds each pair's shared code), `LeakStatsCases.leaktest.js` builds every `statsCases/` case twice and prints its stats after each build, and `LeakTestCases.leaktest.js` builds every `cases/` case twice under five of its suites' option sets (normal, module, `eval-source-map`, all combined, cache pack). Each check holds a build's `Compilation` and what no later build reuses (its module and chunk graphs, chunks, chunk groups and code generation results), so a cache that keeps one of them without the compilation fails too; and after closing, no timer, socket, watcher or other resource may stay active that was not before the case (`process.getActiveResourcesInfo()`, so Node.js 17 or later). A collection walks the whole heap, so the config and `cases/` suites build cases in batches of `BATCH_SIZE` (`leaksOf` in `test/helpers/leakCheck.js`): one collection with every compiler of the batch open, one after all closed. All of them run only through `yarn test:leak` and the `leak` CI job, never with the integration suites.

- **A case that fails leaks.** A batch names each case that leaked; `open` alone names no case, only what kind of resource its batch left. Rerun a case alone with `LEAK_CASES` (a regexp over `category/name`) and `LEAK_SNAPSHOTS=<dir>`, which keeps a heap snapshot of each leaking case in a directory per suite, then ask why it is alive: `node tooling/heap-retainers.js <dir>/<suite>/<category>-<name>.heapsnapshot Compilation` (or `ModuleGraph`, `Chunk`, … for what else it kept) (`<category>-<name>-rebuild` when a rebuild kept the build before it). A case can leak only after another ran, so rerun its whole category when it passes alone. A `LeakConfigCacheCases` case can leak only on a cold cache, so delete `test/js/.cache/LeakConfigCacheCases/<category>/<name>` before rerunning it. A path through `CallSiteInfo` ends at an `Error` whose `stack` nobody read: until then V8 keeps the frames that made it, and their closures. A case that reads another case's output needs that case in the regexp too: the `dll-plugin` consumers load the manifest `0-create-dll` writes, so use `LEAK_CASES='^dll-plugin/(0-create-dll|1-use-dll)$'`. On CI, a failing `leak` job uploads its snapshots as a `leak-snapshots` artifact, kept 7 days, for a leak that never shows locally.
- **`KNOWN_LEAKS`** skips a case that leaks today, with what keeps it; remove the entry with the fix. **`SKIPPED`** names a case whose own assertions assume its usual runner, so it fails before the leak check runs, or one that keeps a build on purpose. A suite's `knownLeaks` and `skipped` add cases for that suite alone; `LeakConfigCacheCases.leaktest.js` skips one.

### Running one integration case

**Run one integration case** by name (`<category> <case-name>`, e.g. `css basic`):

```sh
yarn test:basic --testPathPatterns="ConfigTestCases" --testNamePattern="<category> <case>"
```

Swap in `StatsTestCases`, `HotTestCases`, `WatchTestCases`, … (full matrix in [below](#how-to-run-tests)). Prefix `WEBPACK_TEST_STATS=1` to also write each build's verbose `stats.txt` (`stats.<step>.txt` for watch cases) next to its output under `test/js/`; it's off by default because it costs about as much as the build. The `test262`, `html5lib`, `syntax-equivalence` and `css-parsing` suites need submodules — run `git submodule update --init --depth 1 test/external/test262-cases test/external/html5lib-tests test/external/wpt test/external/css-parsing-tests` first, or they fail confusingly.

**A `configCases/` case** is a mini project: `index.js` (assertions; a throw fails) plus `webpack.config.js`; the emitted bundle is executed, so it must run. Optional: `errors.js` / `warnings.js` export matcher arrays for expected diagnostics (otherwise any error/warning fails the case); `test.filter.js` returns `false` to skip (e.g. by Node version when the fixture itself needs newer syntax — see [Target the Node baseline](../AGENTS.md#target-the-node-baseline)); a case using `wast-loader` is skipped on Node.js 16 and 18 (`test/helpers/skipsWatCase.js` says why); `test.config.js` customizes the run (e.g. `findBundle`). Put DOM changes such as a server-rendered `<link>` in `setupDocument(document, { options, index, target })`, which runs once per run before any bundle executes, never in `moduleScope`, which runs again for every module and so repeats them.

## How to Run Tests

### More scripts

Every command is a `package.json` script; `AGENTS.md` lists the few whose use isn't obvious. The rest:

- `yarn setup` — Install dependencies and link the checkout as `webpack`; non-interactive off a TTY.
- `yarn tsc` — Type check the `lib/` JSDoc.
- `yarn validate:changeset` — Validate pending `.changeset/` files.
- `yarn test:unit` — All `*.unittest.js`.
- `yarn test:unit:invariants` — Every language's syntax fixtures, their snapshots and invariants, which `test:unit` leaves out.
- `yarn test:integration` — Integration suites (`basictest`/`longtest`/`test`).
- `yarn test:leak` — Every config case built twice (on the memory and on the filesystem cache), every `cases/` case built twice under five option sets, every watch case watched through its steps and every hot case built through its updates, then closed, checking nothing outlives them ([details](#leak-cases)).
- `yarn test:test262` / `test:test262-library` / `test:html5lib` / `test:css-parsing` / `test:xmlconf` — Spec-conformance suites.
- `yarn test:minify-corpora` — webpack's one-pass JS minifier vs the published one it replaces, run for run and size for size, over every JS corpus ([details](./syntax.md#javascript)).
- `yarn test:syntax-equivalence` — HTML/CSS/XML prints vs browser DOM and styles (`configCases`, XML fixtures, `wpt`).
- `yarn test:size` — Generated-code size over all `configCases/` (per asset, plus runtime modules per runtime).
- `yarn cover:unit` / `cover:unit:invariants` — Unit-test coverage.
- `yarn types:cover` — Share of `lib/` that is precisely typed.
- `yarn build:examples` — Build `examples/` (verify after changing options).

To execute all tests:

```sh
yarn test
```

**Choose test command based on modified directory:**

| Modified directory/file                | Command                                                                                                                                                      |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `test/unitCases/**/*.unittest.js`      | `yarn test:base --testPathPatterns="<filename>"`                                                                                                             |
| `test/specCases/`                      | Run the matching `yarn test:<suite>` command                                                                                                                 |
| `test/cases/`                          | `yarn test:basic`                                                                                                                                            |
| `test/configCases/`                    | `yarn test:basic --testPathPatterns="ConfigTestCases"`                                                                                                       |
| `test/statsCases/`                     | `yarn test:basic --testPathPatterns="StatsTestCases"`                                                                                                        |
| `test/watchCases/`                     | `yarn test:base --testPathPatterns="WatchTestCases"`                                                                                                         |
| `test/hotCases/`                       | `yarn test:base --testPathPatterns="HotTestCases"`                                                                                                           |
| `test/benchmarkCases/`                 | `FILTER="<case-name>" yarn benchmark`                                                                                                                        |
| `lib/runtime/`                         | `yarn test:size` (size of the generated code; `--filter "<category>/"` narrows it)                                                                           |
| `test/external/test262-cases/`         | `yarn test:test262` (requires `git submodule update --init test/external/test262-cases` first)                                                               |
| `test/external/html5lib-tests/`        | `yarn test:html5lib` (requires `git submodule update --init --depth 1 test/external/html5lib-tests test/external/wpt` first)                                 |
| `test/external/wpt/`                   | `yarn test:html5lib` + `yarn test:syntax-equivalence` (require `git submodule update --init --depth 1 test/external/html5lib-tests test/external/wpt` first) |
| `test/external/css-parsing-tests/`     | `yarn test:css-parsing` (requires `git submodule update --init test/external/css-parsing-tests` first)                                                       |
| `test/external/xml-conformance-suite/` | `yarn test:xmlconf` (requires `git submodule update --init --depth 1 test/external/xml-conformance-suite` first; without it the suite passes as a no-op)     |

**Running a single test case** with `--testNamePattern`. The test name format is `<category> <case-name>` (e.g., `css basic`, `asset url`):

```sh
yarn test:basic --testPathPatterns="ConfigTestCases" --testNamePattern="css basic"
```

Multiple patterns can be combined with `|`:

```sh
yarn test:basic --testPathPatterns="ConfigTestCases" --testNamePattern="css basic|css url"
```

## Contribution Guide

- Add new test cases in the appropriate folder.
- Use Jest assertions and mocks for consistency.
- Run `yarn test` before pushing changes to validate functionality.

## Documentation links

Run `yarn lint:docs-links` with Node.js 24.5 or later to check maintained Markdown at the root and under `docs/`, `tooling/`, and example READMEs. Pass file names to narrow the check, for example `yarn lint:docs-links README.md docs/syntax.md`. Generated changelogs, example templates, changesets, and test fixtures are excluded from the default scan.

The checker collects Markdown links, images, definitions and table links with `webpack.markdown.syntax.SourceProcessor`. It reads embedded HTML attributes with the HTML syntax processor and prints diagnostic excerpts with the Markdown printer. Code and comments are ignored. Relative destinations are checked against the document directory; root-relative paths resolve from the checkout root. Fragments are excluded from HTTP checks; anchor names and non-HTTP schemes are not validated.

HTTP destinations are deduplicated across documents and checked by eight workers. Each HEAD or GET attempt follows at most eight redirects within a shared 15-second deadline per URL. HEAD responses indicating a missing resource or unsupported method are confirmed with GET. Response bodies are discarded. Confirmed 404/410 responses and missing local files fail the command. Timeouts, access denials, rate limits and other unexpected HTTP responses are reported as unverified warnings, never as verified links. The checker honors proxy environment variables on Node.js 24.

The separate `Documentation Links` workflow runs for documentation and checker changes, weekly, and on manual dispatch. Network requests are excluded from `yarn lint`; deterministic local HTTP tests live in `test/unitCases/tooling/check-doc-links.unittest.js`.
