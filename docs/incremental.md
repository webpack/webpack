# Module graph reuse in watch mode

A watch rebuild keeps the previous build's module graph when only module
source files, or files a module's build read, changed or were removed. It
rebuilds the changed modules, keeps the connections of every other module and
runs the complete `seal`: chunks, optimizations and output are built again. There is no option; `lib/watch/Incremental.js` decides per rebuild.

## What a reused build does

- Builds the changed modules at once, as a fresh build does; imports they add
  are resolved and built, imports they drop are disconnected. A module whose
  build read a changed file, as a loader's dependency or a missing file it
  probed, is one of them: its `needBuild` sees the change.
- Resolves again the imports of the changed modules and their entries: a
  module factory may pick a target by reading those files. An importer that
  rebuilds resolves its own imports instead.
- Never builds the module of a removed file: its importers and entries resolve
  again, to another file or to the error a fresh build reports, and the module
  is removed with the others no entry reaches.
- Keeps the entries a function `entry` returns again under the same name and
  request; it adds the new ones and drops the ones it no longer returns.
- Keeps the graph when the previous build ran child compilations, as
  html-webpack-plugin's; each child builds its own graph, from its own module
  cache, so a file only a child reads is no module of the parent's. With
  `cache: false`, or a read-only filesystem cache with
  `maxMemoryGenerations: 0`, it builds the graph again, as a fresh graph runs
  each loader, and the child compilations a loader starts, again.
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
- Keeps what lazy barrels (side-effect-free modules) deferred in the previous
  build, so their deferred requests stay deferred.
- Leaves out what only loaders loaded, through `importModule` or `loadModule`.
  A loader that runs again loads it as in a fresh build; one whose module is
  kept doesn't run, as when a cache restores its module.
- Assumes module factory callbacks (a rule's `use` function, a
  `NormalModuleReplacementPlugin` callback) depend only on their inputs and on
  files, as `module.unsafeCache` already does: a callback answering differently
  for the same request and files isn't asked again for kept dependencies.

## When a rebuild builds a fresh graph

Most reasons are known before `make`. Some show only once the changed modules
are rebuilt; webpack then drops that compilation and starts a fresh one. Plugins
see `beforeCompile`, `compile`, `normalModuleFactory`, `contextModuleFactory`,
`thisCompilation`, `compilation` and `make` twice for that rebuild, and
`finishMake` too when the reason shows only there. The fresh one takes the
modules the dropped one built that are still valid without building them again,
so it calls `stillValidModule` for them. It still reports their problems and
those of their importers, and with `optimization.innerGraph` drops their unused
code. The reasons are:

- The changed module requests other exports of side-effect-free modules that
  import others.
- A module the rebuild dropped requested exports of side-effect-free modules
  that import others. One without imports, as an ignored module, defers nothing
  in either case.
- A module requests exports a kept side-effect-free module still defers: a new
  or cached importer, or one an entry added in `finishMake` reaches.
- A kept side-effect-free module is built again: a file its loader reads
  changed, or a plugin forced the build.
- A `stillValidModule` tap changed what a kept module requests (a resource or an
  export), its context or its resolve options.
- A module this build built resolved imports, and no entry reaches it any more:
  a changed file stopped importing another changed file.
- A kept module whose imports this build resolved again, as a file it imports
  changed or was removed, and no entry reaches it any more.
- With `bail`, one of those imports failed to resolve: a later change may still
  drop the importer, so a fresh graph decides whether the build fails.

- No file changed, a changed or removed file is neither a module resource nor
  read by a module's build (a file only a plugin watches), a plugin read a
  changed file before `make`, even one a module imports or a loader reads (a
  `DllReferencePlugin` manifest),
  the changed files are unknown, or resolving a request of another module read
  a changed or removed file, or found missing or listed a path a module's
  build read.
- A module factory marked a resolution uncacheable, so it resolves that
  request on every build.
- The previous build reported an error before `seal` that no module reports
  again, as an entry that didn't resolve or a plugin's in `finishModules`.
  Errors of modules and of their imports don't count, nor what plugins report
  from `seal` on, as type checkers and linters do: each build reports those
  again. One reporting from what a module factory hook saw doesn't, as kept
  modules skip the factory. Without a cache that restores modules, plugins' later errors count too.
- A plugin executed modules in the previous build (`executeModule`), that build
  did not finish sealing, or a plugin changed module connections after `make`.
- The previous build was superseded before its files were watched:
  `watching.invalidate()` ran while it built, or before `Watching` started the
  watcher on the next tick (from an `afterDone` tap).
- A module isn't a normal, external, raw, context, DLL or delegated module (a
  `false` in `resolve.fallback` or `resolve.alias` makes a raw one;
  `require.context` and an `import()` with an expression make a context one;
  `DllPlugin` makes DLL ones, `DllReferencePlugin` delegated ones), nor one of a
  plugin's own class while a cache restores modules, as mini-css-extract-plugin's,
  or isn't cacheable, a changed module is side-effect-free (a lazy barrel), or a
  description file of a module changed. A context module builds again when its
  directory changes, as in a fresh build.
- `optimization.concatenateModules`, `module.unsafeCache: true`, a custom
  `module.unsafeCache` function (only the default one is allowed),
  or `experiments.deferImport` is in use.

Each rebuild logs whether it reused the graph, and if not, why, under
`webpack.Incremental`. `stats.logging: "log"` shows it:

```text
LOG from webpack.Incremental
    Rebuilding the module graph: no file changed
```
