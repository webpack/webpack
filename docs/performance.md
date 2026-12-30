# Verifying a performance or memory change

<!-- Moved out of AGENTS.md so it loads only when needed; AGENTS.md keeps a pointer here. -->

This whole document is **required** reading before claiming or measuring a performance, memory or emitted-size change.

Perf/memory claims need evidence, and the cheap kinds are the trustworthy ones; prefer, in order:

1. **Counting** — calls, allocations, retained objects. Deterministic; run once.
2. **CPU-profile attribution** — `node --cpu-prof`, sum self time per bucket. Robust to load.
3. **Retained heap** — `node --expose-gc`, GC several times, read `v8.getHeapStatistics().used_heap_size`.
4. **Wall/CPU timing** — last resort: interleave arms in one process, report `n` and dispersion; a difference below run-to-run spread is no result.

`FILTER="<case-name>" yarn benchmark` drives the repo's cases; fixtures are in `test/benchmarkCases/`.

**Some hot methods are sized to V8's inlining budget.** TurboFan won't inline a callee over its bytecode limit (460 at the time of writing), so adding anything to a method just under it silently loses the inlining. `lib/javascript/syntax-parser.js` keeps `readString` and `finishToken` under it deliberately, with rare arms split into `_readStringCold` and `_updateContext`; `readWord`, then under it too, once cost 1.4% from one added argument, before `nextToken` took its word scan in. Check the size before and after touching them:

```sh
# replace path/to/parse-script.js with any script that runs the parser
node --print-bytecode --print-bytecode-filter=finishToken path/to/parse-script.js
```

`node --trace-turbo-inlining` shows what was inlined where and reports `Cannot consider <name> for inlining (reason: 5)` for a too-large callee.

**Instruction counts and time are different claims** — say which a number is. Callgrind over a warmed parse (`valgrind --tool=callgrind --smc-check=all-non-file`, differencing two run lengths so startup and tier-up drop out) resolves work to ~±0.2% and answers "does this do less", not "is the build faster": CPU time on a shared machine needs tens of fresh processes per arm to resolve a few percent, and allocation changes move GC timing in steps that swamp the mutator delta.

Claims about **webpack's CSS/HTML minifier or JS parser vs the ecosystem** (size, speed, memory, safety): run `yarn benchmark:css-tools` / `:html-tools` / `:js-tools` and read the tables (see [tooling/COMPARE_TOOLS.md](../tooling/COMPARE_TOOLS.md)) instead of hand-rolling a comparison.

Claims about **emitted size** are counted with `yarn test:size`: it builds every `configCases/` case with user defaults and reports each asset's raw/gzip/brotli/zstd size, so `lib/runtime/` or dependency-template changes show as bytes on the wire. Compare runs with `--baseline <report>`; the `Code Size` CI job compares against `main`'s last report and comments the diff on the PR.

**gzip decides; raw is only the tiebreak.** Compressed bytes cross the wire and gzip is the floor every client gets (brotli and zstd are subsets), so when compressed columns disagree the "no" wins and the change must earn its way in. Raw still buys decompress, parse and memory: compressed-neutral with less raw is worth taking; less raw but more gzip is not. The columns part along one seam, and knowing a change's side saves measuring it:

- **Removing information** (dead rule, duplicate declaration, a longhand its shorthand implies, whitespace, comments) normally shrinks all columns — no routine check needed, but read the compressed column for small removals, which can delete a run a later match pointed back to.
- **Re-encoding** (a shorter spelling) is where they diverge, because compressors reward repetition and a short novel token widens the literal alphabet. **A re-encoding must show a compressed win.** Both size-based refusals webpack ships are this shape: `output.environment.convertLengthUnits` (`16px` → `1pc`) is off by default for earning nothing compressed, and a string's hex escape stays as written because writing the character saves 6422 raw bytes but costs 595 gzip over the `benchmark:css-tools` fixtures (the same trade leaves a rival 3.8 KB smaller raw on Font Awesome but 0.3 KB bigger gzipped).

This is a review-time acceptance rule, not something a printer consults: no minifier runs a compressor in its inner loop, and ours must not either.

Pitfalls that produced wrong conclusions here:

- **Micro-benchmarks of one function lie** — V8's escape analysis deletes non-escaping allocations and the compilation cache hides repeated `new Function` cost. Measure inside a real build.
- **Changing async structure is not neutral** — adding `process.nextTick`/`setImmediate` or collapsing callbacks reorders module processing and drags order-dependent work along. Prove order unchanged before believing the delta.
- **Pick a fixture that emits** — `three-long` tree-shakes to 0 bytes in production, skipping codegen/render/minify and inflating any front-end phase's share. Corroborate on a case that emits.
- **Verify semantics every time** — module count, on-disk output hashes, and error/warning counts unchanged. Two empty outputs prove nothing.

## Reading the code-size report

**Then check wire cost.** `yarn test:size` (and the `Code Size` CI job, which compares against `main`'s last report and comments on the PR) builds every `configCases/` case and reports **one row per changed asset**: raw before → after plus gzip/brotli/zstd. **It is information, never a verdict** — it doesn't fail, and moving numbers isn't a defect. It answers:

- **Which files changed, by how much?** The per-asset table is the headline; no suite-wide total is reported (nothing actionable). Raw is what the generator wrote, compressed is what users download — read both; a raw saving with no gzip saving mostly moved entropy. [gzip decides](#verifying-a-performance-or-memory-change).
- **Which way?** 🔴 ↑ grew, 🟢 ↓ shrank.
- **Change or new?** Assets both runs emit are changes; ones only one run emits are new or deleted files, not deltas. They're in separate tables — changed first and unfolded, new/deleted folded, each with its own row budget — and separate verdict rows (`Changed …` vs `New` / `Deleted`), so new test cases' bundles don't bury real changes.
- **webpack or the case?** A bundle is a function of its case's source, so adding assertions to a `configCases/` case grows its bundle without touching `lib/`. The report measures each case's module source and splits changed assets: `Changed, test untouched` is webpack's doing and the row size claims are read from; `Changed, test edited` has a `Test edit` column with bytes of source gained — a bundle growing less than its case isn't a regression. Cite the first row, never suite-wide numbers, when a PR touches both `lib/` and tests.
- **What does a whole app download?** The **Sample apps** table sums every asset of each application in `test/sizeCoreReports/` (web, node and webworker apps with script and ES module output, and a library per `output.library.type`): the one place the report reads like a real bundle, since a config case isolates a single feature. Only apps that are new, changed or deleted are open; unchanged ones are folded.
- **Did a runtime gain or lose a runtime module?** A second table counts runtime modules per runtime and names those that came or went, split the same way (a runtime a new case brought gained nothing). Deliberately no per-runtime-module bytes (not what anyone downloads); the count catches a runtime module added for one target and forgotten for another.

Read the "emitted nothing" note first: a case whose build now errors contributes no bytes, which otherwise looks like an improvement. When the numbers moved, say what it reported in the PR.

## Minimizer pool cutoffs

Under `parallel: "auto"`, `minimizer-webpack-plugin` starts a worker pool only for enough input. Each minimizer that can run on a worker answers how much through `getMinPoolInputSize(workers)`, a **measured** number: a faster minimizer needs more input to pay for a pool, a slower one less.

**Re-measure in the same PR** as any change to a minimizer's time or memory (`js-minify.js`, `css-minify.js`, `html-minify.js`, `json-minify.js`, or the parser, printer and plugins under them), and update the function, this table and `test/unitCases/SyntaxContracts.unittest.js`. If the numbers hold, say so in the PR.

1. Build with `MinimizerPlugin` on 6 equal assets of real source, one minimizer at a time, once with `parallel: false` and once with `parallel: 3`, on 4 CPUs. Use a fresh process per run, interleave the two, and take the median of 3 or more.
2. Time from before to after `PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE`, and read peak memory from `process.resourceUsage().maxRSS`.
3. Raise the input size until the pool saves about 15% of that time. That size is the cutoff; `Infinity` when it never does, or saves too little to be worth the pool's memory.
4. For more workers than the machine has CPUs, give 3 workers only the share each would get. This is a best case: it leaves out what starting the other workers costs.

| Minimizer    | Cutoff                          | Measured                                                                                   |
| ------------ | ------------------------------- | ------------------------------------------------------------------------------------------ |
| `jsMinify`   | 16 MiB, or 1 MiB from 4 workers | 3 workers: 3% saved at 2 MB, 12% at 12 MB, 18% at 16 MB; at 1 MB 18% with 4 and 38% with 7 |
| `cssMinify`  | 12 MiB, or 1 MiB from 5 workers | 3 workers: 8% lost at 2 MB, 17% saved at 12 MB; at 1 MB 17% with 5 and 33% with 7          |
| `htmlMinify` | `Infinity`                      | 3 workers: 10% lost at 2 MB, 8% saved at 24 MB                                             |
| `jsonMinify` | `Infinity`                      | 3 workers: 73% lost at 2 MB; 22% saved at 12 MB is only 47 ms                              |

`xmlMinify` never runs on a worker, so it has none.

## Startup cost

Every process starts cold, and loading code is most of that start, so pay only for what this input and these options use:

- **Load on first use**: reach a module some inputs or options never need through one lazy accessor, not a top-of-file import.
- **Keep cheap things light**: constants and option helpers callers need live apart from the heavy code that uses them.
- **Turned-off work costs nothing**: build tables, regexes and closures on first use, not at load or construction.
- **Prove it by counting** which modules a fresh process loads, not by timing it: CI's Module Loading report compares the counts with the base for each way webpack is used, and `yarn lint:module-loading` prints them and fails when a `lib/` file another package loads reaches `lib/index.js` (hand the package a function, not a path) or when using one language's syntax or minifier loads `lib/Compiler.js`.

## Keep instance shapes stable

Initialize **every** instance field in the constructor — `undefined`/`null` for those first assigned later. A first assignment outside the constructor forces a V8 hidden-class (Shape) transition, splitting instances across shapes: inline caches go polymorphic/megamorphic (a hot read can cost ~2× at two shapes, more when megamorphic), and code optimized for the first shape deopts with `wrong map`. Never `delete` a field (dictionary mode); set it to `undefined`. One trailing field gains little, but the rule is uniform so reviewers needn't judge case by case — it's why `Dependency` sets all its `_loc*` slots up front. Deliberate symbol-keyed sparse slots are the documented exception.

Adding a public (non-`_`) field to a class compiled into `types.d.ts` needs `yarn fix:special`: constructor order sets member order in the generated declarations.

## Dependency graph allocations

Read optional dependency metadata with `getMetaIfExisting`; reserve `getMeta` for writes. Import and reexport conditions share closures per module graph. A shared condition reads the dependency from its connection, which `ModuleGraph.setResolvedModule` pairs with that condition. Keep these caches weak so they do not retain finished compilations.

Star reexports store a prefix length into the module's shared star list, not a copy of every preceding dependency. Reading `otherStarExports` materializes its array for compatibility; serialization preserves compact lengths and still accepts older arrays. A star-reexport check reuses its assignment calculation for both hidden and conflicting names without caching across graph changes.

Keep graph-query fast paths outside closure-heavy walkers. A nested callback capturing local state can allocate a function context even when an earlier branch returns. Check bytecode and allocations in a real build before moving that callback.

Concatenated modules share identical reference strings within a single concatenation. Each source replacement retains its reference, so caching only the encoded export path still leaves a string per use. Key by the rendered text, not the identity of a plugin's mutable export path.
