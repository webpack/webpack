# Experimental incremental watch

The first experiment retains the module graph during `make`. Every rebuild still
runs the complete `seal`, including chunk construction, optimizations and output.
It does not implement incremental seal from PR #21563.

```js
module.exports = {
	mode: "development",
	experiments: { incremental: true },
	optimization: {
		sideEffects: false,
		concatenateModules: false
	}
};
```

The option defaults to `false`, including with `futureDefaults`.

This first version targets static entries and ordinary modules that emit
JavaScript, without module rules or loaders. External modules are kept as well;
an `externals` function is not called again for imports of unchanged modules. Editing one existing source rebuilds changed modules
and preserves connections from unchanged modules. Imports can be added or removed.
Memory and filesystem caches remain independent of graph reuse.

A fresh module graph is used when the previous build has errors, child
compilations, module kinds other than normal and external, loaders, dynamic
entries or `make` taps from plugins other than webpack's entry, loader options
cache and worker plugins.
Multiple modified files, removed files, invalidations without changed files and
changes outside existing module resources use the normal build path.
Changes to resolver description files also use the normal build path, even when
those files are imported as modules.
`module.unsafeCache: true`, side-effects optimization, concatenation and deferred imports disable
reuse. HMR and plugins that change the graph or add late entries are outside this
first experiment's supported scope.

Resolution dependencies remain watched conservatively in a build that removes modules.
The next build uses a fresh graph to drop those discarded dependencies before reuse resumes.
This version still checks every retained module's build snapshot. It does not
promise rebuild cost proportional only to the number of changed files.

Each rebuild logs whether it reused the graph, and if not, why, under
`webpack.Incremental`. `stats.logging: "log"` shows it:

```text
LOG from webpack.Incremental
    Rebuilding the module graph: 2 files changed, not one
```

Plugins must not cache compilation-specific results by `ModuleGraph` identity.
The graph can outlive a compilation when this experiment is enabled.
A watch build's `Stats` share that graph with the next build, so read them, for
example with `stats.toJson()`, before the next build starts; a later read can
show the next build's module connections and reasons.
This holds when iterating a watching (`for await (const stats of compiler.watch(options))`) too:
read each `Stats` in the loop body before the next build starts. A rebuild that
starts before the loop receives the previous build's `Stats` uses a fresh graph.
