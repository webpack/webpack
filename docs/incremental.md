# Module graph reuse in watch mode

A watch rebuild keeps the previous build's module graph when one source file
changed. It rebuilds the changed module, keeps the connections of every other
module and runs the complete `seal`: chunks, optimizations and output are built
again. There is no option; `lib/watch/Incremental.js` decides per rebuild.

## What a reused build does

- Rebuilds the changed module through `rebuildModule`; imports it adds are
  resolved and built, imports it drops are disconnected.
- Resolves again the imports and entries of the changed module: a module
  factory may pick a target by reading that file.
- Removes modules no entry reaches any more, before `finishMake` taps run.
  Kept modules reached only through an entry of the previous build are reported
  once a `finishMake` tap adds that entry again, and removed otherwise.
- Builds a new `ModuleGraph`: each kept dependency is connected again to the
  module `make` resolved it to, and each kept module starts with fresh exports
  information, so `seal` computes everything again as in a fresh build. The
  previous graph is only read, so its `Stats` keep their reasons, issuers,
  depths and used exports. Modules are shared between builds, so a module's
  source and size in an earlier `Stats` follow its latest build.
- Reports each kept module through `stillValidModule`. When a plugin taps a
  `buildQueue` hook, kept modules pass the queue alongside the rebuild instead.
- Watches again what resolving each kept module's and kept entry's dependencies
  read in the previous build; what a removed module resolved is dropped.

## When a rebuild builds a fresh graph

- More than one file changed, a file was removed, the changed file isn't a
  module resource, the changed files are unknown, or resolving a request of
  another module read the changed file.
- A module factory marked a resolution uncacheable, so it resolves that
  request on every build.
- The previous build had errors or child compilations, executed modules while
  building (`importModule`), did not finish sealing, or a plugin changed module
  connections after `make`.
- A module isn't a normal or external module, isn't cacheable, or is
  side-effect-free (lazy barrels defer its imports), or a description file of a
  module changed.
- `optimization.concatenateModules`, `module.unsafeCache: true`, a custom
  `module.unsafeCache` function (only the default one is allowed),
  `experiments.deferImport` or a function `entry` is in use.

Each rebuild logs whether it reused the graph, and if not, why, under
`webpack.Incremental`. `stats.logging: "log"` shows it:

```text
LOG from webpack.Incremental
    Rebuilding the module graph: 2 files changed, not one
```
