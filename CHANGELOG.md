# webpack

## 5.114.6

### Patch Changes

- Write deterministic module ids as short strings to shrink production bundles. (by [@alexander-akait](https://github.com/alexander-akait) in [#24650](https://github.com/webpack/webpack/pull/24650))

- Preserve Unicode line and paragraph separators in data URI payloads. (by [@prajwal-vl](https://github.com/prajwal-vl) in [#24679](https://github.com/webpack/webpack/pull/24679))

- Export `webpack.json.jsonMinify`, add `compiler.platform.browsers`, and make the default CSS minimizer follow browserslist environments. (by [@alexander-akait](https://github.com/alexander-akait) in [#24863](https://github.com/webpack/webpack/pull/24863))

- Fix astral names, radix literals, shadowed `undefined` and TypeScript parsing. (by [@alexander-akait](https://github.com/alexander-akait) in [#24728](https://github.com/webpack/webpack/pull/24728))

- Read the right `default` when skipping a side-effect-free barrel. (by [@alexander-akait](https://github.com/alexander-akait) in [#24678](https://github.com/webpack/webpack/pull/24678))

- Resolve dynamic requests through package.json `exports` and `imports` fields. (by [@alexander-akait](https://github.com/alexander-akait) in [#24862](https://github.com/webpack/webpack/pull/24862))

- Preserve nested math functions when minifying relative CSS colors. (by [@alexander-akait](https://github.com/alexander-akait) in [#24843](https://github.com/webpack/webpack/pull/24843))

- Lower nested CSS rules browsers cannot read, keeping order and whole parent. (by [@alexander-akait](https://github.com/alexander-akait) in [#24677](https://github.com/webpack/webpack/pull/24677))

- Merge more CSS shorthands and rules, and map each rule a merge keeps. (by [@alexander-akait](https://github.com/alexander-akait) in [#24849](https://github.com/webpack/webpack/pull/24849))

- Load the current entry and runtime files in Node.js output after a rebuild. (by [@alexander-akait](https://github.com/alexander-akait) in [#24682](https://github.com/webpack/webpack/pull/24682))

- Load `.env.production` when `mode` is not set. (by [@alexander-akait](https://github.com/alexander-akait) in [#24681](https://github.com/webpack/webpack/pull/24681))

- Fix eager shared modules crashing when only non-eager versions are shared. (by [@alexander-akait](https://github.com/alexander-akait) in [#24811](https://github.com/webpack/webpack/pull/24811))

- Keep Module Federation ids and hashes the same across build directories. (by [@alexander-akait](https://github.com/alexander-akait) in [#24739](https://github.com/webpack/webpack/pull/24739))

- Fix destructuring `import.meta` paths in builds mixing `.js` and `.mjs` files. (by [@alexander-akait](https://github.com/alexander-akait) in [#24808](https://github.com/webpack/webpack/pull/24808))

- Check `"name" in namespace` against the exports a module has at runtime. (by [@alexander-akait](https://github.com/alexander-akait) in [#24719](https://github.com/webpack/webpack/pull/24719))

- Keep a missing optional `require` a warning when its binding is re-exported. (by [@bobbyiliev](https://github.com/bobbyiliev) in [#24791](https://github.com/webpack/webpack/pull/24791))

- Keep `?.` after a CommonJS `require()` call, so a missing key no longer throws. (by [@alexander-akait](https://github.com/alexander-akait) in [#24699](https://github.com/webpack/webpack/pull/24699))

- Fix entry modules and assets that several entries, runtimes or chunks share. (by [@alexander-akait](https://github.com/alexander-akait) in [#24700](https://github.com/webpack/webpack/pull/24700))

- Keep a zero angle's unit in math functions nested in a transform. (by [@alexander-akait](https://github.com/alexander-akait) in [#24839](https://github.com/webpack/webpack/pull/24839))

- Preserve collection adder calls and ArrayBuffer option effects in minification. (by [@alexander-akait](https://github.com/alexander-akait) in [#24741](https://github.com/webpack/webpack/pull/24741))

- Allow missing and new keys on JSON and CommonJS objects that modules re-export. (by [@Pcmhacker-piro](https://github.com/Pcmhacker-piro) in [#24735](https://github.com/webpack/webpack/pull/24735))

- Minify more unread code and fix moved code reading a shadowed name. (by [@dependabot](https://github.com/apps/dependabot) in [#23922](https://github.com/webpack/webpack/pull/23922))

- Avoid duplicate banners and shebangs on files shared by multiple chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#24801](https://github.com/webpack/webpack/pull/24801))

- Read `async satisfies T` in TypeScript and lay out `case` bodies, generator methods and import attributes as Prettier does. (by [@alexander-akait](https://github.com/alexander-akait) in [#24772](https://github.com/webpack/webpack/pull/24772))

- Keep attributes of rebuilt HTML tags and minify their CSS, handlers and URLs. (by [@alexander-akait](https://github.com/alexander-akait) in [#24775](https://github.com/webpack/webpack/pull/24775))

- Update web manifests with fixed filenames when their icons change. (by [@Pcmhacker-piro](https://github.com/Pcmhacker-piro) in [#24704](https://github.com/webpack/webpack/pull/24704))

- Report problems of modules a dropped watch build had already built. (by [@alexander-akait](https://github.com/alexander-akait) in [#24787](https://github.com/webpack/webpack/pull/24787))

- Fix watch rebuilds that fail in `importModule`, and reuse the module graph after it. (by [@bjohansebas](https://github.com/bjohansebas) in [#24769](https://github.com/webpack/webpack/pull/24769))

- Include amdContainer in chunk hashes for named amd and amd-require libraries. (by [@opens-05](https://github.com/opens-05) in [#24867](https://github.com/webpack/webpack/pull/24867))

- Prefer an explicit `browserslist:` query over the local config's defaults. (by [@alexander-akait](https://github.com/alexander-akait) in [#24706](https://github.com/webpack/webpack/pull/24706))

- Load chunks whose own filename reads the compilation hash. (by [@alexander-akait](https://github.com/alexander-akait) in [#24836](https://github.com/webpack/webpack/pull/24836))

- Resolve custom selectors inside `:not()` and `@scope` when minifying CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#24824](https://github.com/webpack/webpack/pull/24824))

- Fix chunk, asset and update paths in ESM output after a hot update. (by [@alexander-akait](https://github.com/alexander-akait) in [#24688](https://github.com/webpack/webpack/pull/24688))

- Fix a build that never ended on an SVG file cut off in its doctype. (by [@alexander-akait](https://github.com/alexander-akait) in [#24695](https://github.com/webpack/webpack/pull/24695))

- Fix `buildHttp` proxies that need a port, a login, IPv6 or a timeout. (by [@alexander-akait](https://github.com/alexander-akait) in [#24819](https://github.com/webpack/webpack/pull/24819))

- Fix path checks for directory names that start with `..` or with another name. (by [@alexander-akait](https://github.com/alexander-akait) in [#24721](https://github.com/webpack/webpack/pull/24721))

- Declare how much input pays for a worker pool in the built-in minimizers. (by [@alexander-akait](https://github.com/alexander-akait) in [#24745](https://github.com/webpack/webpack/pull/24745))

- Reuse identical `splitChunks` chunks so output is stable, and split faster. (by [@alexander-akait](https://github.com/alexander-akait) in [#24830](https://github.com/webpack/webpack/pull/24830))

- Fix minified redeclared functions and `?.` and `??` compiled to temporaries, and fold late values, calls, constants, unread writes, function types and statements in one pass. (by [@alexander-akait](https://github.com/alexander-akait), [@aryanraj45](https://github.com/aryanraj45) in [#24661](https://github.com/webpack/webpack/pull/24661))

  <!-- cspell:ignore aryanraj -->

- Minify CSS in one pass and keep names, vendor properties still in effect, what each target reads, rules beside an invalid selector and late imports ignored. (by [@alexander-akait](https://github.com/alexander-akait) in [#24694](https://github.com/webpack/webpack/pull/24694))

- Shrink repeated guards, loop exits and redeclared writes when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#24663](https://github.com/webpack/webpack/pull/24663))

- Reduce minified gzip size with fewer, steadier names and shorter private keys. (by [@alexander-akait](https://github.com/alexander-akait) in [#24693](https://github.com/webpack/webpack/pull/24693))

- Fold more single-use values, unused arguments and exits in one minify pass. (by [@aryanraj45](https://github.com/aryanraj45) in [#24718](https://github.com/webpack/webpack/pull/24718))

  <!-- cspell:ignore aryanraj -->

- Reduce minified size by splitting private objects and dropping unread code first. (by [@alexander-akait](https://github.com/alexander-akait) in [#24740](https://github.com/webpack/webpack/pull/24740))

- Shrink minified JavaScript by folding small functions, aliases and late values. (by [@alexander-akait](https://github.com/alexander-akait), [@aryanraj45](https://github.com/aryanraj45) in [#24768](https://github.com/webpack/webpack/pull/24768))

  <!-- cspell:ignore aryanraj -->

- Merge inline scripts in builds, only where safe, and inline SVG styles faster. (by [@alexander-akait](https://github.com/alexander-akait) in [#24802](https://github.com/webpack/webpack/pull/24802))

- Fix wrongly minified code and shrink the minified output of short programs. (by [@alexander-akait](https://github.com/alexander-akait) in [#24810](https://github.com/webpack/webpack/pull/24810))

- Correct CSS, HTML, JavaScript and Markdown output that broke or changed meaning. (by [@alexander-akait](https://github.com/alexander-akait) in [#24786](https://github.com/webpack/webpack/pull/24786))

- Keep spacing stable when beautifying CSS selectors with comments and escapes. (by [@pranavamittaldev](https://github.com/pranavamittaldev) in [#24857](https://github.com/webpack/webpack/pull/24857))

- Report the CSS source size as a module's total size. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#24788](https://github.com/webpack/webpack/pull/24788))

- Keep every part of a `background` or `mask` position in minified CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#24842](https://github.com/webpack/webpack/pull/24842))

- Keep a UNC host label of invalid punycode in file URLs as Node.js 26.15.1 does. (by [@dependabot](https://github.com/apps/dependabot) in [#24755](https://github.com/webpack/webpack/pull/24755))

- Stop reporting a used define as unused when its module is concatenated. (by [@Godzy-Me](https://github.com/Godzy-Me) in [#24792](https://github.com/webpack/webpack/pull/24792))

- Fix false reports in the unused configuration and missing source maps hints. (by [@alexander-akait](https://github.com/alexander-akait) in [#24795](https://github.com/webpack/webpack/pull/24795))

- Reduce the CPU time and memory minifying or beautifying JavaScript, CSS, HTML and XML takes. (by [@alexander-akait](https://github.com/alexander-akait) in [#24708](https://github.com/webpack/webpack/pull/24708))

- Keep `require.resolve(…).member` from loading and running the module. (by [@alexander-akait](https://github.com/alexander-akait) in [#24771](https://github.com/webpack/webpack/pull/24771))

- Reduce the time plugins that merge chunks by size take with many chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#24800](https://github.com/webpack/webpack/pull/24800))

- Speed up watch rebuilds, most of all code-only edits and late plugin errors. (by [@alexander-akait](https://github.com/alexander-akait) in [#24724](https://github.com/webpack/webpack/pull/24724))

- Keep file watchers between watch rebuilds, so updates arrive sooner. (by [@bjohansebas](https://github.com/bjohansebas) in [#24774](https://github.com/webpack/webpack/pull/24774))

- Require watchpack 2.9.3 and enhanced-resolve 5.27.3 for their fixes. (by [@alexander-akait](https://github.com/alexander-akait) in [#24826](https://github.com/webpack/webpack/pull/24826))

- Keep every export of an exported `await import()` namespace. (by [@rf-liu](https://github.com/rf-liu) in [#24851](https://github.com/webpack/webpack/pull/24851))

- Keep comments inside JavaScript headers and lists when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#24813](https://github.com/webpack/webpack/pull/24813))

- Keep the exports of a barrel that `importModule` runs while others import it. (by [@alexander-akait](https://github.com/alexander-akait) in [#24813](https://github.com/webpack/webpack/pull/24813))

- Read watch times lazily internally while preserving public timestamp maps. (by [@alexander-akait](https://github.com/alexander-akait) in [#24832](https://github.com/webpack/webpack/pull/24832))

- Report each seal diagnostic once when a plugin requests an additional seal. (by [@bjohansebas](https://github.com/bjohansebas) in [#24664](https://github.com/webpack/webpack/pull/24664))

- Generate CLI flags for every supported schema shape, such as `module.rules[].resolve`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24837](https://github.com/webpack/webpack/pull/24837))

- Start parsing JavaScript faster in each build. (by [@alexander-akait](https://github.com/alexander-akait) in [#24871](https://github.com/webpack/webpack/pull/24871))

- Speed up watch rebuilds with fewer lookups and allocations. (by [@alexander-akait](https://github.com/alexander-akait) in [#24856](https://github.com/webpack/webpack/pull/24856))

## 5.114.5

### Patch Changes

- Give used exports one-character names before two-character ones when mangling. (by [@alexander-akait](https://github.com/alexander-akait) in [#24516](https://github.com/webpack/webpack/pull/24516))

- Drop imports made unreachable by inlined constants on the left of `&&` or `||`. (by [@hai-x](https://github.com/hai-x) in [#24533](https://github.com/webpack/webpack/pull/24533))

- Fix a build error for `Object.defineProperty(exports, "x", { value })` when `value` is a `require()` result. (by [@bobbyiliev](https://github.com/bobbyiliev) in [#24633](https://github.com/webpack/webpack/pull/24633))

- Fix a crash in a shared module whose CommonJS re-export only one entry uses. (by [@bobbyiliev](https://github.com/bobbyiliev) in [#24590](https://github.com/webpack/webpack/pull/24590))

- Support accessors and methods of any key as `DefinePlugin` values. (by [@alexander-akait](https://github.com/alexander-akait) in [#24539](https://github.com/webpack/webpack/pull/24539))

- Keep `DefinePlugin` numbers, regular expressions and functions valid anywhere. (by [@alexander-akait](https://github.com/alexander-akait) in [#24521](https://github.com/webpack/webpack/pull/24521))

- Emit the runtime when an entry point depends on a stylesheet entry point. (by [@alexander-akait](https://github.com/alexander-akait) in [#24560](https://github.com/webpack/webpack/pull/24560))

- Keep global entries out of page-only HTML entries. (by [@alexander-akait](https://github.com/alexander-akait) in [#24537](https://github.com/webpack/webpack/pull/24537))

- Keep the logger free of Node.js built-ins and other webpack modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#24559](https://github.com/webpack/webpack/pull/24559))

- Keep what a function sets when its only call prints it in place. (by [@alexander-akait](https://github.com/alexander-akait) in [#24535](https://github.com/webpack/webpack/pull/24535))

- Preserve call effects and finish more JavaScript folds in one minifying pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#24534](https://github.com/webpack/webpack/pull/24534))

- Fix lost calls, wrong `this`, early `let` reads, dead code's `var`s, iterated arguments, repeated `catch` names, lost mappings and invalid minified JavaScript. (by [@alexander-akait](https://github.com/alexander-akait) in [#24509](https://github.com/webpack/webpack/pull/24509))

- Keep CSS `random()` values apart and anonymous functions unnamed when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#24647](https://github.com/webpack/webpack/pull/24647))

- Keep `typeof` guards of built-ins the target may lack when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#24630](https://github.com/webpack/webpack/pull/24630))

- Keep required parentheses when printing private field access in JavaScript. (by [@Pcmhacker-piro](https://github.com/Pcmhacker-piro) in [#24573](https://github.com/webpack/webpack/pull/24573))

- Report conflicting `export *` names only when imported, self re-exports included. (by [@alexander-akait](https://github.com/alexander-akait) in [#24555](https://github.com/webpack/webpack/pull/24555))

- Keep a newer watching active when an older one is closed again. (by [@alexander-akait](https://github.com/alexander-akait) in [#24543](https://github.com/webpack/webpack/pull/24543))

- Fix analyzable ESM output where `__webpack_public_path__` reads a `const`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24515](https://github.com/webpack/webpack/pull/24515))

- Keep the markup export of an HTML page's library name in either name order. (by [@alexander-akait](https://github.com/alexander-akait) in [#24538](https://github.com/webpack/webpack/pull/24538))

- Tree-shake namespaces destructured from a dynamic `import()`. (by [@hai-x](https://github.com/hai-x) in [#24532](https://github.com/webpack/webpack/pull/24532))

- Fix public path writes and worker urls read against an entry baseUri. (by [@alexander-akait](https://github.com/alexander-akait) in [#24613](https://github.com/webpack/webpack/pull/24613))

- Fix module libraries with workers, self-imports or missing re-exported names. (by [@Godzy-Me](https://github.com/Godzy-Me) in [#24587](https://github.com/webpack/webpack/pull/24587))

- Resolve a worker publicPath against the entry baseUri, and keep worker resource hints to the configuration (by [@alexander-akait](https://github.com/alexander-akait) in [#24639](https://github.com/webpack/webpack/pull/24639))

- Keep each chunk's manifest key when multiple chunks emit the same file. (by [@Pcmhacker-piro](https://github.com/Pcmhacker-piro) in [#24625](https://github.com/webpack/webpack/pull/24625))

- Fix wrong live export values in module libraries that share a runtime chunk. (by [@Godzy-Me](https://github.com/Godzy-Me) in [#24588](https://github.com/webpack/webpack/pull/24588))

- Use each chunk's own `output.devtoolNamespace` in source map source names. (by [@alexander-akait](https://github.com/alexander-akait) in [#24656](https://github.com/webpack/webpack/pull/24656))

- Store emitted asset content once in the filesystem cache instead of twice. (by [@alexander-akait](https://github.com/alexander-akait) in [#24523](https://github.com/webpack/webpack/pull/24523))

- Fix POSIX character classes such as `[[:digit:]]` in globs to match Node.js. (by [@alexander-akait](https://github.com/alexander-akait) in [#24530](https://github.com/webpack/webpack/pull/24530))

- Fix JavaScript output, improve compression and speed up minification. (by [@alexander-akait](https://github.com/alexander-akait) in [#24524](https://github.com/webpack/webpack/pull/24524))

- Skip a second file system read when snapshotting paths resolving found missing. (by [@bjohansebas](https://github.com/bjohansebas) in [#24584](https://github.com/webpack/webpack/pull/24584))

- Emit namespace objects in ESM libraries as pure expressions consumers can drop. (by [@bjohansebas](https://github.com/bjohansebas) in [#24607](https://github.com/webpack/webpack/pull/24607))

- Reverse `to top`/`0deg` linear gradients after dropping a trailing `100%`. (by [@ShakilUrRehman21](https://github.com/ShakilUrRehman21) in [#24548](https://github.com/webpack/webpack/pull/24548))

- Fold assignments under `delete`, `void` initializers with effects and methods returning arrays during the first JavaScript minification pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#24637](https://github.com/webpack/webpack/pull/24637))

- Inline single-use helpers of acyclic modules into the functions calling them. (by [@alexander-akait](https://github.com/alexander-akait) in [#24541](https://github.com/webpack/webpack/pull/24541))

- Match shared prereleases in ranges like `>=2.0.0-rc.1 <3` as npm does. (by [@Godzy-Me](https://github.com/Godzy-Me) in [#24531](https://github.com/webpack/webpack/pull/24531))

- Keep everything a rest element or unknown key can read in `import().then()` and chained patterns. (by [@alexander-akait](https://github.com/alexander-akait) in [#24550](https://github.com/webpack/webpack/pull/24550))

- Watch the package.json a shared module reads its required version from. (by [@bjohansebas](https://github.com/bjohansebas) in [#24645](https://github.com/webpack/webpack/pull/24645))

- Call CommonJS exports that ignore `this` without the `(0, …)` wrapper. (by [@alexander-akait](https://github.com/alexander-akait) in [#24552](https://github.com/webpack/webpack/pull/24552))

- Fix builds importing a name a side-effect-free module does not export. (by [@Godzy-Me](https://github.com/Godzy-Me) in [#24585](https://github.com/webpack/webpack/pull/24585))

- Inline small helpers called more than once into each of their calls. (by [@alexander-akait](https://github.com/alexander-akait) in [#24569](https://github.com/webpack/webpack/pull/24569))

- Drop redundant empty HTML blocks, keeping one between inline content. (by [@alexander-akait](https://github.com/alexander-akait) in [#24598](https://github.com/webpack/webpack/pull/24598))

- Preserve constructors, throws, names, closures and legal comments in minified JS. (by [@alexander-akait](https://github.com/alexander-akait) in [#24565](https://github.com/webpack/webpack/pull/24565))

- Keep syntax the target lacks, such as optional chaining, out of minified code. (by [@alexander-akait](https://github.com/alexander-akait) in [#24626](https://github.com/webpack/webpack/pull/24626))

- Reduce minified gzip size for quotes, guards and unread masked conditionals. (by [@alexander-akait](https://github.com/alexander-akait) in [#24556](https://github.com/webpack/webpack/pull/24556))

- Fold JavaScript parameter aliases and guarded returns in one pass. (by [@aryanraj45](https://github.com/aryanraj45) in [#24606](https://github.com/webpack/webpack/pull/24606))

- Create the magic comment context only when a comment needs evaluating. (by [@alexander-akait](https://github.com/alexander-akait) in [#24529](https://github.com/webpack/webpack/pull/24529))

- Fix CSS, HTML, Markdown and JavaScript output for malformed or misnested input. (by [@alexander-akait](https://github.com/alexander-akait) in [#24522](https://github.com/webpack/webpack/pull/24522))

- Warn when entrypoints sharing a runtime set different runtime options. (by [@bjohansebas](https://github.com/bjohansebas) in [#24662](https://github.com/webpack/webpack/pull/24662))

- Speed up watch rebuilds and hot updates by reusing unchanged modules and chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#24517](https://github.com/webpack/webpack/pull/24517))

- Speed up HTML plugins that skip children in deeply nested markup. (by [@alexander-akait](https://github.com/alexander-akait) in [#24566](https://github.com/webpack/webpack/pull/24566))

- Speed up production builds of projects with large import cycles. (by [@Godzy-Me](https://github.com/Godzy-Me) in [#24536](https://github.com/webpack/webpack/pull/24536))

- Keep the write of a lowered optional chain that `typeof` reads when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#24595](https://github.com/webpack/webpack/pull/24595))

- Run a module with side effects when a barrel re-exports its inlined export. (by [@alexander-akait](https://github.com/alexander-akait) in [#24596](https://github.com/webpack/webpack/pull/24596))

- Load the entry points an HTML page depends on, even with no script of its own. (by [@alexander-akait](https://github.com/alexander-akait) in [#24601](https://github.com/webpack/webpack/pull/24601))

- Drop more dead code when minifying beside locals that hold built-ins. (by [@alexander-akait](https://github.com/alexander-akait) in [#24603](https://github.com/webpack/webpack/pull/24603))

- Speed up parsing of modules that export a function declaration. (by [@alexander-akait](https://github.com/alexander-akait) in [#24617](https://github.com/webpack/webpack/pull/24617))

- Add `RuntimeEntryPlugin` to run a module first in every page running JavaScript. (by [@alexander-akait](https://github.com/alexander-akait) in [#24616](https://github.com/webpack/webpack/pull/24616))

- Parse Markdown with deeply nested or unclosed brackets up to 40 times faster. (by [@alexander-akait](https://github.com/alexander-akait) in [#24632](https://github.com/webpack/webpack/pull/24632))

- Run `RuntimeEntryPlugin`'s module before global entries and in more pages. (by [@alexander-akait](https://github.com/alexander-akait) in [#24636](https://github.com/webpack/webpack/pull/24636))

- Bake hashed chunk urls into analyzable ESM output under hot module replacement. (by [@alexander-akait](https://github.com/alexander-akait) in [#24651](https://github.com/webpack/webpack/pull/24651))

- Use numeric zero as a chunk ID in manifests and keep chunk keys unique when multiple files share a preferred key. (by [@alexander-akait](https://github.com/alexander-akait) in [#24654](https://github.com/webpack/webpack/pull/24654))

- Fix globs combining a literal closing bracket with a POSIX character class. (by [@alexander-akait](https://github.com/alexander-akait) in [#24597](https://github.com/webpack/webpack/pull/24597))

- Update chunk origin requests when reusing the chunk graph in watch mode. (by [@alexander-akait](https://github.com/alexander-akait) in [#24597](https://github.com/webpack/webpack/pull/24597))

- Avoid recycling a second idle loader worker when growth is refused. (by [@alexander-akait](https://github.com/alexander-akait) in [#24597](https://github.com/webpack/webpack/pull/24597))

- Reduce JavaScript minifier scans and fold more calls and loops in one pass. (by [@aryanraj45](https://github.com/aryanraj45) in [#24641](https://github.com/webpack/webpack/pull/24641))

  <!-- cspell:ignore aryanraj -->

## 5.114.4

### Patch Changes

- Fix stale CSS module class names after a transitively composed module changes. (by [@alexander-akait](https://github.com/alexander-akait) in [#24469](https://github.com/webpack/webpack/pull/24469))

- Let loaders and `ManifestPlugin` name the type of their data with a generic. (by [@alexander-akait](https://github.com/alexander-akait) in [#24479](https://github.com/webpack/webpack/pull/24479))

- Call the function that a value moved into its arguments may replace. (by [@alexander-akait](https://github.com/alexander-akait) in [#24460](https://github.com/webpack/webpack/pull/24460))

- Keep sequences, inlined calls and `if`s in a minified `?:` branch valid and in place. (by [@alexander-akait](https://github.com/alexander-akait) in [#24477](https://github.com/webpack/webpack/pull/24477))

- Fix analyzable ESM output where `__webpack_public_path__` is reassigned. (by [@alexander-akait](https://github.com/alexander-akait) in [#24487](https://github.com/webpack/webpack/pull/24487))

- Isolate `SourceProcessor` plugins, accept an array of them, wait for `async` visitors in `processAsync` and report misuse. (by [@alexander-akait](https://github.com/alexander-akait) in [#24461](https://github.com/webpack/webpack/pull/24461))

- Fix source maps near moved comments and `default:;`, and Markdown runs after `stop()`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24483](https://github.com/webpack/webpack/pull/24483))

- Fix watch graph reuse after a removed file with `bail` or an uncacheable import. (by [@bjohansebas](https://github.com/bjohansebas) in [#24463](https://github.com/webpack/webpack/pull/24463))

- Report a failed build queue hook instead of crashing on the unbuilt module. (by [@bjohansebas](https://github.com/bjohansebas) in [#24493](https://github.com/webpack/webpack/pull/24493))

- Fix wrong and invalid JavaScript minifier output, and map merged modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#24454](https://github.com/webpack/webpack/pull/24454))

- Rebuild when a multi-compiler watch resumes after several changes. (by [@alexander-akait](https://github.com/alexander-akait) in [#24501](https://github.com/webpack/webpack/pull/24501))

- Print and visit CSS as edited when a `SourceProcessor` visitor removes nodes. (by [@alexander-akait](https://github.com/alexander-akait) in [#24476](https://github.com/webpack/webpack/pull/24476))

- Minify CSS and HTML alike when a visitor only reads the tree. (by [@alexander-akait](https://github.com/alexander-akait) in [#24473](https://github.com/webpack/webpack/pull/24473))

- Run a CLI with `"type": "module"` on Windows from the `webpack` executable. (by [@alexander-akait](https://github.com/alexander-akait) in [#24492](https://github.com/webpack/webpack/pull/24492))

- Keep the runtime working when an entry declares a name that it reads. (by [@alexander-akait](https://github.com/alexander-akait) in [#24462](https://github.com/webpack/webpack/pull/24462))

- Fix `in` checks for a CommonJS module re-exported as a namespace. (by [@alexander-akait](https://github.com/alexander-akait) in [#24459](https://github.com/webpack/webpack/pull/24459))

- Shrink JavaScript minified in one pass: loop exits, switch breaks and inlining. (by [@alexander-akait](https://github.com/alexander-akait) in [#24472](https://github.com/webpack/webpack/pull/24472))

- Inline constants into functions of modules that no import cycle reaches. (by [@alexander-akait](https://github.com/alexander-akait) in [#24486](https://github.com/webpack/webpack/pull/24486))

- Speed up JavaScript beautify printing. (by [@alexander-akait](https://github.com/alexander-akait) in [#24478](https://github.com/webpack/webpack/pull/24478))

- Reuse the watch graph when only a loader read the file or `entry` is a function. (by [@bjohansebas](https://github.com/bjohansebas) in [#24466](https://github.com/webpack/webpack/pull/24466))

- Close sooner after a thread stringified a source map's sources content. (by [@alexander-akait](https://github.com/alexander-akait) in [#24460](https://github.com/webpack/webpack/pull/24460))

- Keep absolute paths out of source map names for ignored modules. (by [@msuozzo](https://github.com/msuozzo) in [#24450](https://github.com/webpack/webpack/pull/24450))

- Print a Babel default parameter once when its function is inlined. (by [@alexander-akait](https://github.com/alexander-akait) in [#24502](https://github.com/webpack/webpack/pull/24502))

- Speed up watch rebuilds that reuse the module graph, and use less memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#24474](https://github.com/webpack/webpack/pull/24474))

- Speed up the seal steps of watch rebuilds: ids, split chunks, HMR and hints. (by [@alexander-akait](https://github.com/alexander-akait) in [#24467](https://github.com/webpack/webpack/pull/24467))

- Speed up the `cacheUnaffected` check of watch rebuilds. (by [@alexander-akait](https://github.com/alexander-akait) in [#24475](https://github.com/webpack/webpack/pull/24475))

- Fold a minified value past the `;` that module concatenation leaves before its read. (by [@alexander-akait](https://github.com/alexander-akait) in [#24488](https://github.com/webpack/webpack/pull/24488))

## 5.114.3

### Patch Changes

- Add JavaScript compression and mangling plugins applied with `use`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24434](https://github.com/webpack/webpack/pull/24434))

- Fix minified JavaScript, HTML and Markdown output, and slow Markdown space runs. (by [@alexander-akait](https://github.com/alexander-akait) in [#24346](https://github.com/webpack/webpack/pull/24346))

- Keep the values an inlined call's argument reads from outside it. (by [@bjohansebas](https://github.com/bjohansebas) in [#24330](https://github.com/webpack/webpack/pull/24330))

- Keep the call an arrow function returns when minifying a call whose result is unused. (by [@alexander-akait](https://github.com/alexander-akait) in [#24349](https://github.com/webpack/webpack/pull/24349))

- Fix JavaScript minifier hangs, slow number lists, wrong exits and inlined calls. (by [@alexander-akait](https://github.com/alexander-akait) in [#24356](https://github.com/webpack/webpack/pull/24356))

- Keep used CommonJS exports, and finish builds where a module reads its own re-export. (by [@alexander-akait](https://github.com/alexander-akait) in [#24383](https://github.com/webpack/webpack/pull/24383))

- Fix CSS, HTML and Markdown output that changed meaning, was read wrongly or ran numbers together. (by [@alexander-akait](https://github.com/alexander-akait) in [#24391](https://github.com/webpack/webpack/pull/24391))

- Run a module listed in `sideEffects` when its only used export is inlined. (by [@alexander-akait](https://github.com/alexander-akait) in [#24387](https://github.com/webpack/webpack/pull/24387))

- Keep modules that throw or run code in destructuring, `switch` cases, `in` checks, templates with unknown values, `extends` or early reads, and drop ones that only read a namespace or built-in member. (by [@alexander-akait](https://github.com/alexander-akait) in [#24426](https://github.com/webpack/webpack/pull/24426))

- Cache dependencies below a file and notice missing files once created. (by [@bjohansebas](https://github.com/bjohansebas) in [#24332](https://github.com/webpack/webpack/pull/24332))

- Store modules whose loader exports no function in the persistent cache. (by [@alexander-akait](https://github.com/alexander-akait) in [#24388](https://github.com/webpack/webpack/pull/24388))

- Report a failed cache index rename instead of never finishing the store. (by [@alexander-akait](https://github.com/alexander-akait) in [#24406](https://github.com/webpack/webpack/pull/24406))

- Keep the `#fragment` of assets inlined as data URIs. (by [@bjohansebas](https://github.com/bjohansebas) in [#24336](https://github.com/webpack/webpack/pull/24336))

- Minify an SVG `data:` URL even when it has a `#fragment`. (by [@bjohansebas](https://github.com/bjohansebas) in [#24396](https://github.com/webpack/webpack/pull/24396))

- Inline JavaScript helpers, simplify conditional expressions and switch statements, and reuse short names across scopes during minification. (by [@aryanraj45](https://github.com/aryanraj45) in [#24308](https://github.com/webpack/webpack/pull/24308))

- Import module externals in the order the source evaluates them. (by [@bjohansebas](https://github.com/bjohansebas) in [#24399](https://github.com/webpack/webpack/pull/24399))

- Reduce the size of JavaScript minified in one pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#24331](https://github.com/webpack/webpack/pull/24331))

- Report an error in an entry with top-level await that is in an import cycle. (by [@alexander-akait](https://github.com/alexander-akait) in [#24424](https://github.com/webpack/webpack/pull/24424))

- Minify JavaScript alike with and without a source map and whatever file came before, map code inside inlined functions, keep every rule a CSS visitor puts beside a top-level one, and read `let` as a name before `-->` or a reserved word on the next line. (by [@alexander-akait](https://github.com/alexander-akait) in [#24351](https://github.com/webpack/webpack/pull/24351))

- Fix a crash when entries lazily import a module that re-exports one of them. (by [@rf-liu](https://github.com/rf-liu) in [#24369](https://github.com/webpack/webpack/pull/24369))

- Keep the ids of shared and `lazy-once` context chunks between rebuilds. (by [@alexander-akait](https://github.com/alexander-akait) in [#24394](https://github.com/webpack/webpack/pull/24394))

- Apply `javascript` options to inline scripts in the HTML and XML minifiers instead of ignoring them. (by [@alexander-akait](https://github.com/alexander-akait) in [#24397](https://github.com/webpack/webpack/pull/24397))

- Speed up watch rebuilds by reusing the module graph of unchanged modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#24307](https://github.com/webpack/webpack/pull/24307))

- Reuse the module graph in watch rebuilds with side-effect-free modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#24358](https://github.com/webpack/webpack/pull/24358))

- Rebuild the graph when a plugin forces a kept side-effect-free module to build. (by [@alexander-akait](https://github.com/alexander-akait) in [#24398](https://github.com/webpack/webpack/pull/24398))

- Keep JavaScript syntax trees reusable across minifying prints with any options. (by [@alexander-akait](https://github.com/alexander-akait) in [#24419](https://github.com/webpack/webpack/pull/24419))

- Reduce JavaScript minifier work and shrink calls, checks and unused stores. (by [@alexander-akait](https://github.com/alexander-akait) in [#24319](https://github.com/webpack/webpack/pull/24319))

- Reduce repeated syntax reads and speed up HTML parsing and printing. (by [@alexander-akait](https://github.com/alexander-akait) in [#24335](https://github.com/webpack/webpack/pull/24335))

- Fix Markdown parsing and printing bugs, and reduce repeated work. (by [@alexander-akait](https://github.com/alexander-akait) in [#24345](https://github.com/webpack/webpack/pull/24345))

- Restore unchanged provided exports of kept modules without asking the cache. (by [@alexander-akait](https://github.com/alexander-akait) in [#24429](https://github.com/webpack/webpack/pull/24429))

- Reuse the generated code of unchanged modules in watch rebuilds. (by [@alexander-akait](https://github.com/alexander-akait) in [#24437](https://github.com/webpack/webpack/pull/24437))

- Reuse the watch graph after an unresolved import; add each kept path once. (by [@alexander-akait](https://github.com/alexander-akait) in [#24440](https://github.com/webpack/webpack/pull/24440))

- Keep the blank lines after unclosed HTML in Markdown quotes, and tokenize deeply nested Markdown lists faster. (by [@alexander-akait](https://github.com/alexander-akait) in [#24410](https://github.com/webpack/webpack/pull/24410))

- Fix a loader thread reading the previous answer of a synchronous call to the main thread. (by [@alexander-akait](https://github.com/alexander-akait) in [#24405](https://github.com/webpack/webpack/pull/24405))

## 5.114.2

### Patch Changes

- Keep runtime-only CommonJS re-exports in concatenated namespace objects. (by [@alexander-akait](https://github.com/alexander-akait) in [#24255](https://github.com/webpack/webpack/pull/24255))

- Add a `code` to the error and warning classes, and print it in stats output. (by [@alexander-akait](https://github.com/alexander-akait) in [#24228](https://github.com/webpack/webpack/pull/24228))

- Keep a constant argument read through an alias in the JavaScript minifier. (by [@bjohansebas](https://github.com/bjohansebas) in [#24227](https://github.com/webpack/webpack/pull/24227))

- Keep the value of a `const` inlined into an inlined call's argument. (by [@alexander-akait](https://github.com/alexander-akait) in [#24328](https://github.com/webpack/webpack/pull/24328))

- Keep inlined functions' names and scopes clear of callers and `if`s. (by [@alexander-akait](https://github.com/alexander-akait) in [#24239](https://github.com/webpack/webpack/pull/24239))

- Parenthesize a sequence the minifier prints as a nested conditional's test. (by [@aryanraj45](https://github.com/aryanraj45) in [#24250](https://github.com/webpack/webpack/pull/24250))

- Fix minified `null` checks written `null` first or against an unbuilt regexp. (by [@alexander-akait](https://github.com/alexander-akait) in [#24220](https://github.com/webpack/webpack/pull/24220))

- Add codes to common webpack errors and warnings. (by [@alexander-akait](https://github.com/alexander-akait) in [#24247](https://github.com/webpack/webpack/pull/24247))

- Allow loaders to handle JSX in `.tsx` files with built-in TypeScript. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#24256](https://github.com/webpack/webpack/pull/24256))

- Add codes to more webpack errors and warnings. (by [@alexander-akait](https://github.com/alexander-akait) in [#24249](https://github.com/webpack/webpack/pull/24249))

- Bundle workers imported from `node:worker_threads`. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#24232](https://github.com/webpack/webpack/pull/24232))

- Report the webpack code of a wrapped error or warning. (by [@alexander-akait](https://github.com/alexander-akait) in [#24262](https://github.com/webpack/webpack/pull/24262))

- Add codes to the remaining errors and warnings that had none. (by [@alexander-akait](https://github.com/alexander-akait) in [#24288](https://github.com/webpack/webpack/pull/24288))

- Keep a catch-shadowed `var` bound to its catch parameter in concatenation. (by [@alexander-akait](https://github.com/alexander-akait) in [#24325](https://github.com/webpack/webpack/pull/24325))

- Stop CSS minification from folding `line-height` into an invalid `font`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24241](https://github.com/webpack/webpack/pull/24241))

- Preserve catch-shadowed and impure redeclared var initializers. (by [@alexander-akait](https://github.com/alexander-akait) in [#24318](https://github.com/webpack/webpack/pull/24318))

- Avoid redundant semicolons after declarations when removing exports. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#24253](https://github.com/webpack/webpack/pull/24253))

- Reject a write through a re-exported namespace after module concatenation. (by [@alexander-akait](https://github.com/alexander-akait) in [#24261](https://github.com/webpack/webpack/pull/24261))

- Fold CSS name case the same way in minify and beautify. (by [@alexander-akait](https://github.com/alexander-akait) in [#24230](https://github.com/webpack/webpack/pull/24230))

- Fold const alias reads and drop unread function stores when minifying. (by [@bjohansebas](https://github.com/bjohansebas) in [#24224](https://github.com/webpack/webpack/pull/24224))

- Apply `node:` built-in keys of `resolve.alias` and `resolve.fallback` to bare imports. (by [@alexander-akait](https://github.com/alexander-akait) in [#24221](https://github.com/webpack/webpack/pull/24221))

- Emit classic deferred script siblings for classic HTML pages. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#24294](https://github.com/webpack/webpack/pull/24294))

- Skip unused JavaScript output for page-only HTML entries. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#24290](https://github.com/webpack/webpack/pull/24290))

- Escape quotes in chunks inlined into `<iframe srcdoc>` attributes. (by [@alexander-akait](https://github.com/alexander-akait) in [#24322](https://github.com/webpack/webpack/pull/24322))

- Keep a `<script type>` the HTML minifier needs over a non-JavaScript `language`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24219](https://github.com/webpack/webpack/pull/24219))

- Report modules moved off exited loader threads; keep plugin symbols on Node 10. (by [@alexander-akait](https://github.com/alexander-akait) in [#24240](https://github.com/webpack/webpack/pull/24240))

- Shrink one-pass minified repeated forms, recursive functions and comparisons. (by [@alexander-akait](https://github.com/alexander-akait) in [#24226](https://github.com/webpack/webpack/pull/24226))

- Keep rewritten Web App Manifest icon URLs intact after a BOM or non-ASCII text. (by [@alexander-akait](https://github.com/alexander-akait) in [#24260](https://github.com/webpack/webpack/pull/24260))

- Shrink and stabilize one-pass JavaScript output and prevent late cache restores from retaining closed compilers. (by [@alexander-akait](https://github.com/alexander-akait) in [#24275](https://github.com/webpack/webpack/pull/24275))

- Fix `SerializedMap` and `SerializedSet` types failing with the `esnext` lib. (by [@alexander-akait](https://github.com/alexander-akait) in [#24254](https://github.com/webpack/webpack/pull/24254))

- Let `runtimeChunk.name` functions return `undefined` in the types. (by [@alexander-akait](https://github.com/alexander-akait) in [#24281](https://github.com/webpack/webpack/pull/24281))

- Fix `externals.byLayer` and `SourceProcessor` option types for TypeScript 7. (by [@alexander-akait](https://github.com/alexander-akait) in [#24287](https://github.com/webpack/webpack/pull/24287))

- Match `output.copy` globs as Node.js `fs.globSync` does for a `..` after `**`, for an `ignore` naming a directory above the copied files, and for symlinks to one directory. (by [@alexander-akait](https://github.com/alexander-akait) in [#24209](https://github.com/webpack/webpack/pull/24209))

- Preserve Markdown automatic links and align syntax classes and beautify layout. (by [@alexander-akait](https://github.com/alexander-akait) in [#24218](https://github.com/webpack/webpack/pull/24218))

- Drop unused classes whose super webpack replaced as unused when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#24264](https://github.com/webpack/webpack/pull/24264))

- Speed up watch rebuilds by reusing resolutions and postponing idle cache stores. (by [@alexander-akait](https://github.com/alexander-akait) in [#24291](https://github.com/webpack/webpack/pull/24291))

- Fold reads of constant objects built from other constant objects when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#24268](https://github.com/webpack/webpack/pull/24268))

- Fold constants hoisted functions read early when minifying with `unsafe`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24273](https://github.com/webpack/webpack/pull/24273))

- Read later declarations from nested functions when minifying with `unsafe`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24277](https://github.com/webpack/webpack/pull/24277))

- Read the scopes each module's build parse logged when concatenating modules, so most inner module code is not parsed again. (by [@alexander-akait](https://github.com/alexander-akait) in [#24272](https://github.com/webpack/webpack/pull/24272))

- Pack loader jobs into running threads when growth is refused. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#24299](https://github.com/webpack/webpack/pull/24299))

- Speed up JavaScript minifier analysis, naming and expression printing. (by [@aryanraj45](https://github.com/aryanraj45) in [#24229](https://github.com/webpack/webpack/pull/24229))

- Speed up the JavaScript minifier on many imports, classes or chained calls. (by [@bjohansebas](https://github.com/bjohansebas) in [#24223](https://github.com/webpack/webpack/pull/24223))

- Reduce repeated syntax tree searches and source map lookups during JavaScript minification. (by [@aryanraj45](https://github.com/aryanraj45) in [#24283](https://github.com/webpack/webpack/pull/24283))

- Reduce the memory reserved when writing compressed filesystem cache files. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#24280](https://github.com/webpack/webpack/pull/24280))

- Speed up watch rebuilds by reusing module identifiers and lowercased names. (by [@alexander-akait](https://github.com/alexander-akait) in [#24265](https://github.com/webpack/webpack/pull/24265))

- Reduce memory allocated while building the chunk graph and naming chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#24295](https://github.com/webpack/webpack/pull/24295))

- Preserve unquoted script attributes ending in a slash when emitting classic scripts. (by [@alexander-akait](https://github.com/alexander-akait) in [#24306](https://github.com/webpack/webpack/pull/24306))

## 5.114.1

### Patch Changes

- Keep exports referenced by empty and nested empty destructuring patterns. (by [@rf-liu](https://github.com/rf-liu) in [#24192](https://github.com/webpack/webpack/pull/24192))

- Keep a function the minifier leaves in place when a dead alias reads it. (by [@alexander-akait](https://github.com/alexander-akait) in [#24196](https://github.com/webpack/webpack/pull/24196))

- Keep `else` separate from inlined JavaScript statements. (by [@aryanraj45](https://github.com/aryanraj45) in [#24210](https://github.com/webpack/webpack/pull/24210))

- Rename chunks that bake a changed compilation hash. (by [@alexander-akait](https://github.com/alexander-akait) in [#24203](https://github.com/webpack/webpack/pull/24203))

- Keep JSON arrays iterable when destructured with an array pattern. (by [@alexander-akait](https://github.com/alexander-akait) in [#24199](https://github.com/webpack/webpack/pull/24199))

- Reduce JavaScript minifier gzip gaps without changing runtime behavior. (by [@alexander-akait](https://github.com/alexander-akait) in [#24206](https://github.com/webpack/webpack/pull/24206))

- Apply `resolve.alias` and `resolve.fallback` to `node:` built-in module requests. (by [@alexander-akait](https://github.com/alexander-akait) in [#24204](https://github.com/webpack/webpack/pull/24204))

- Create an absent tuple as an array when CLI arguments set its items. (by [@alexander-akait](https://github.com/alexander-akait) in [#24202](https://github.com/webpack/webpack/pull/24202))

- Shrink minified JavaScript where swc and oxc printed smaller output. (by [@alexander-akait](https://github.com/alexander-akait) in [#24208](https://github.com/webpack/webpack/pull/24208))

- Fix continuation indentation in Markdown inline code. (by [@alexander-akait](https://github.com/alexander-akait) in [#24197](https://github.com/webpack/webpack/pull/24197))

- Fix Markdown strikethrough precedence. (by [@alexander-akait](https://github.com/alexander-akait) in [#24205](https://github.com/webpack/webpack/pull/24205))

- Count only errors with hidden details in `stats.errorsSpace` summaries. (by [@alexander-akait](https://github.com/alexander-akait) in [#24215](https://github.com/webpack/webpack/pull/24215))

- Speed up the JavaScript minifier on functions with many aliases. (by [@bjohansebas](https://github.com/bjohansebas) in [#24193](https://github.com/webpack/webpack/pull/24193))

- Type the remaining any, unknown and object values by what they hold. (by [@alexander-akait](https://github.com/alexander-akait) in [#24189](https://github.com/webpack/webpack/pull/24189))

- Deprecate ESTree nodes in favor of node ids in parser plugin APIs and results. (by [@alexander-akait](https://github.com/alexander-akait) in [#24190](https://github.com/webpack/webpack/pull/24190))

- Reduce JavaScript parser allocations. (by [@alexander-akait](https://github.com/alexander-akait) in [#24201](https://github.com/webpack/webpack/pull/24201))

## 5.114.0

### Minor Changes

- Minify JavaScript with webpack's own minifier, `webpack.javascript.jsMinify`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23532](https://github.com/webpack/webpack/pull/23532))

- Add crash-safe shared plugin threads via `experiments.threads`, `compiler.worker()` and `compiler.getWorkerPool()`, with keyed calls that do not block other threads, the owning webpack as `this.webpack`, per-thread resource limits, idle-memory recycling, loader jobs that replace worn threads without stalling, loader-context file system overrides that stay on the main thread, custom loader option checks that run on every job and options that are revalidated after a change, safe error fields, `then` exports, shutdown that waits for fallback calls, explicit ArrayBuffer ownership transfer and transfers for source-only loader results. (by [@alexander-akait](https://github.com/alexander-akait) in [#23374](https://github.com/webpack/webpack/pull/23374))

- Add an `additionalEntries` hook to inject entries into Web Worker entrypoints. (by [@alexander-akait](https://github.com/alexander-akait) in [#23682](https://github.com/webpack/webpack/pull/23682))

- Skip a side-effect-free `export *` passthrough that also exports `default`. (by [@hai-x](https://github.com/hai-x) in [#23518](https://github.com/webpack/webpack/pull/23518))

- Allow a parser `parse` and a generator `generate` to return a promise. (by [@alexander-akait](https://github.com/alexander-akait) in [#24106](https://github.com/webpack/webpack/pull/24106))

- Allow the `module.parser.html.template` function to return a promise. (by [@alexander-akait](https://github.com/alexander-akait) in [#24183](https://github.com/webpack/webpack/pull/24183))

- Shorten CSS further and add the `renameKeyframes` and `rebaseZIndex` options. (by [@alexander-akait](https://github.com/alexander-akait) in [#23514](https://github.com/webpack/webpack/pull/23514))

- Add experimental Markdown parsing, printing and editing with spec tests. (by [@alexander-akait](https://github.com/alexander-akait) in [#23928](https://github.com/webpack/webpack/pull/23928))

- Improve shared beautify layouts and embedded formatting in HTML. (by [@alexander-akait](https://github.com/alexander-akait) in [#23963](https://github.com/webpack/webpack/pull/23963))

- Add `webpack.util.glob` and match path globs as `path.matchesGlob` does. (by [@alexander-akait](https://github.com/alexander-akait) in [#24178](https://github.com/webpack/webpack/pull/24178))

- Add `module.parser.javascript.classicWorker: "preserve"` to keep `type: "classic"` workers as scripts under `output.module`, reject module externals in classic workers, and skip resource hints in workers. (by [@alexander-akait](https://github.com/alexander-akait) in [#23653](https://github.com/webpack/webpack/pull/23653))

- Add `optimization.concatenateModules.crossChunkImports` for native ESM imports. (by [@alexander-akait](https://github.com/alexander-akait) in [#23491](https://github.com/webpack/webpack/pull/23491))

- Let `SourceProcessor` visitors edit the CSS, HTML and JavaScript trees they walk, take a CSS or HTML parse's tree out of the parser to read it again later, as JavaScript's already can, keep a whole parse with `tree: true` to walk or print it later without parsing again, find a node again in a later parse by `path.ordinal()`, and edit the source text a node covers in a `mode: "copy"` run. (by [@alexander-akait](https://github.com/alexander-akait) in [#22948](https://github.com/webpack/webpack/pull/22948))

- Add CSS `tokenize`, token parts, CSS and HTML node helpers and JS error codes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23757](https://github.com/webpack/webpack/pull/23757))

- Shrink runtime helpers using target-aware object, DOM and Base64 APIs. (by [@alexander-akait](https://github.com/alexander-akait) in [#23494](https://github.com/webpack/webpack/pull/23494))

- Add experiments.buildHttp.maxSize to cap fetched resources, 256 MiB by default. (by [@alexander-akait](https://github.com/alexander-akait) in [#23771](https://github.com/webpack/webpack/pull/23771))

- Load cached classes with `import()`, and let `registerLoader` return a promise. (by [@alexander-akait](https://github.com/alexander-akait) in [#23810](https://github.com/webpack/webpack/pull/23810))

- Run loader chains on the shared threads instead of `thread-loader`: opt in per rule with `module.rules[].threads: true` under `experiments.threads`. Loaders keep the real `_module`, `_compilation`, `_compiler`, `emitFile` and whatever else plugins put on the loader context through synchronous proxies, with main-thread fallback for property definitions, circular inputs and symbol results. Loader jobs warm one thread at compile time and add threads only when they pay for their start-up. The new `NormalModule.getCompilationHooks(compilation).runLoaders` hook lets a plugin run a module's loader chain elsewhere, as the loader threads do. (by [@hai-x](https://github.com/hai-x) in [#22127](https://github.com/webpack/webpack/pull/22127))

- Make `compiler.watch(watchOptions)` work without a handler and read its builds with `for await (const stats of watching)`; leaving the loop closes the watching. (by [@alexander-akait](https://github.com/alexander-akait) in [#23893](https://github.com/webpack/webpack/pull/23893))

### Patch Changes

- Fix JavaScript parsing, printing, dependency scans and webpack-sources types. (by [@alexander-akait](https://github.com/alexander-akait) in [#23597](https://github.com/webpack/webpack/pull/23597))

- Free restored cache buffers after the persistent cache unpacks pack content. (by [@alexander-akait](https://github.com/alexander-akait) in [#23485](https://github.com/webpack/webpack/pull/23485))

- Fix TypeScript assertion, generic call, and anonymous class parsing. (by [@alexander-akait](https://github.com/alexander-akait) in [#23716](https://github.com/webpack/webpack/pull/23716))

- Honor disabled statement sequences in the JavaScript minifier. (by [@aryanraj45](https://github.com/aryanraj45) in [#23972](https://github.com/webpack/webpack/pull/23972))

- Keep `ns.sub.member` read from `export * as sub`, not a sibling `export *`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23550](https://github.com/webpack/webpack/pull/23550))

- Keep barrel imports resolved when export usage analysis is disabled and barrel exports and module graph independent of build order, fail the build when a chunk includes a barrel whose imports are still deferred, and release lazy barrel state before seal to lower peak memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#23558](https://github.com/webpack/webpack/pull/23558))

- Preserve live exports and omit ambiguous names across external star re-exports. (by [@bjohansebas](https://github.com/bjohansebas) in [#24027](https://github.com/webpack/webpack/pull/24027))

- Preserve exported then functions and their receivers in dynamic imports. (by [@bjohansebas](https://github.com/bjohansebas) in [#23630](https://github.com/webpack/webpack/pull/23630))

- Keep each chunk's devtool namespace when modules are shared between entries. (by [@bjohansebas](https://github.com/bjohansebas) in [#23632](https://github.com/webpack/webpack/pull/23632))

- Make late importers, and importers of an async import cycle, wait for it to finish. (by [@martinjlowm](https://github.com/martinjlowm) in [#23769](https://github.com/webpack/webpack/pull/23769))

- Preserve a leading U+FEFF character when minifying embedded CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#23693](https://github.com/webpack/webpack/pull/23693))

- Resolve a CSS Modules `@value` named inside another `@value` or inside `calc()` in `animation`, imported ones included. (by [@alexander-akait](https://github.com/alexander-akait) in [#23768](https://github.com/webpack/webpack/pull/23768))

- Report error locations in the original file using the source map from loaders. (by [@alexander-akait](https://github.com/alexander-akait) in [#23828](https://github.com/webpack/webpack/pull/23828))

- Fix `Maximum call stack size exceeded` on long side-effect-free import chains. (by [@alexander-akait](https://github.com/alexander-akait) in [#23857](https://github.com/webpack/webpack/pull/23857))

- Fix a build crash on `"key" in value` when `value` is an inlined export. (by [@alexander-akait](https://github.com/alexander-akait) in [#23873](https://github.com/webpack/webpack/pull/23873))

- Tree-shake unused derived classes; emit `class {}` for their unused superclass. (by [@filipsobol](https://github.com/filipsobol) in [#23867](https://github.com/webpack/webpack/pull/23867))

- Accept text after a pure annotation and `// @__NO_SIDE_EFFECTS__` line comments. (by [@filipsobol](https://github.com/filipsobol) in [#23869](https://github.com/webpack/webpack/pull/23869))

- Sort the modules listed in a runtime-dependent concatenation bailout reason. (by [@alexander-akait](https://github.com/alexander-akait) in [#23877](https://github.com/webpack/webpack/pull/23877))

- Accept `undefined` again in falsy plugin and loader slots with schema-utils 4.8.7. (by [@dependabot](https://github.com/apps/dependabot) in [#23924](https://github.com/webpack/webpack/pull/23924))

- Fix a syntax error when a comma precedes an assignment of a function or class. (by [@hai-x](https://github.com/hai-x) in [#23901](https://github.com/webpack/webpack/pull/23901))

- Treat pure `module.exports.<key> = value` writes as side-effect-free, but keep writes through a re-export. (by [@hai-x](https://github.com/hai-x) in [#23906](https://github.com/webpack/webpack/pull/23906))

- Keep a DefinePlugin object's missing member a valid assignment target. (by [@alexander-akait](https://github.com/alexander-akait) in [#24090](https://github.com/webpack/webpack/pull/24090))

- Include the asset `outputPath` and an empty `publicPath` in the module hash. (by [@alexander-akait](https://github.com/alexander-akait) in [#24077](https://github.com/webpack/webpack/pull/24077))

- Fix minified output, source maps and embedded source caching bugs. (by [@alexander-akait](https://github.com/alexander-akait) in [#24023](https://github.com/webpack/webpack/pull/24023))

- Accept uppercase Base64 markers when inlining data URLs. (by [@alexander-akait](https://github.com/alexander-akait) in [#24077](https://github.com/webpack/webpack/pull/24077))

- Require a module outside a CommonJS concatenation once, not at every use. (by [@alexander-akait](https://github.com/alexander-akait) in [#23903](https://github.com/webpack/webpack/pull/23903))

- Respect asset rule public paths and refresh hashed asset URLs in ESM output. (by [@alexander-akait](https://github.com/alexander-akait) in [#24103](https://github.com/webpack/webpack/pull/24103))

- Give each tuple item of an array schema its own flag in `cli.getArguments()`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24106](https://github.com/webpack/webpack/pull/24106))

- Fix context regexps from cloned `new RegExp` calls and wrapped alternatives. (by [@alexander-akait](https://github.com/alexander-akait) in [#24103](https://github.com/webpack/webpack/pull/24103))

- Fix CSS tree replay and syntax bugs, including Markdown inline and HTML parsing. (by [@aryanraj45](https://github.com/aryanraj45) in [#23489](https://github.com/webpack/webpack/pull/23489))

- Preserve SVG rendering, XML attribute values and non-UTF-8 XML bytes during minification. (by [@alexander-akait](https://github.com/alexander-akait) in [#23738](https://github.com/webpack/webpack/pull/23738))

- Map every statement the JavaScript minifier joins into a sequence. (by [@alexander-akait](https://github.com/alexander-akait) in [#23498](https://github.com/webpack/webpack/pull/23498))

- Fix a JavaScript minifier stack overflow where conditional branches print alike. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23902](https://github.com/webpack/webpack/pull/23902))

- Restore minification for SVG files imported with `asset/source`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23500](https://github.com/webpack/webpack/pull/23500))

- Stop the unused modules hint from reporting a module only in chunks where it is an entry. (by [@Godzy-Me](https://github.com/Godzy-Me) in [#23983](https://github.com/webpack/webpack/pull/23983))

- Recognize alias use with resource queries or fragments in unused config hints. (by [@tushar-313](https://github.com/tushar-313) in [#24024](https://github.com/webpack/webpack/pull/24024))

- Resolve a lazy import() to the latest evaluation of a self-accepting module. (by [@hai-x](https://github.com/hai-x) in [#23517](https://github.com/webpack/webpack/pull/23517))

- Fix hot updates lost to hash reuse, chunk removal, module moves or import order. (by [@aryanraj45](https://github.com/aryanraj45) in [#23551](https://github.com/webpack/webpack/pull/23551))

- Match a fresh build's warnings and "Did you mean" hints after a watch rebuild. (by [@aryanraj45](https://github.com/aryanraj45) in [#23555](https://github.com/webpack/webpack/pull/23555))

- Cancel the initial build when the watcher closes before it starts. (by [@siddiksawani](https://github.com/siddiksawani) in [#23736](https://github.com/webpack/webpack/pull/23736))

- Reset global and sticky regexps in every regexp option and honor nested unmanaged paths. (by [@alexander-akait](https://github.com/alexander-akait) in [#23595](https://github.com/webpack/webpack/pull/23595))

- Compile adjacent `**` glob segments as one to avoid slow backtracking. (by [@alexander-akait](https://github.com/alexander-akait) in [#23598](https://github.com/webpack/webpack/pull/23598))

- Match leading dots in path globs as `path.matchesGlob` does. (by [@alexander-akait](https://github.com/alexander-akait) in [#24187](https://github.com/webpack/webpack/pull/24187))

- Fix the default export of CSS text and sheet modules that are not concatenated. (by [@alexander-akait](https://github.com/alexander-akait) in [#23675](https://github.com/webpack/webpack/pull/23675))

- Keep a shared `import()` inside entries and workers that load no async chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#23717](https://github.com/webpack/webpack/pull/23717))

- Escape line separators in emitted file names and template literal characters. (by [@alexander-akait](https://github.com/alexander-akait) in [#23718](https://github.com/webpack/webpack/pull/23718))

- Load chunks, hot updates and wasm files whose names hold a query, fragment or `%`. (by [@alexander-akait](https://github.com/alexander-akait) in [#24068](https://github.com/webpack/webpack/pull/24068))

- Use `dependenciesCount` for `percentByDependencies` in `ProgressPlugin`. (in [`e060ea7`](https://github.com/webpack/webpack/commit/e060ea736a06670ecb5980c3cf6eac2db46b1d45))

- Escape `[name]` and other placeholders in UMD externals and library names. (by [@alexander-akait](https://github.com/alexander-akait) in [#23728](https://github.com/webpack/webpack/pull/23728))

- Keep CSS `@layer` statements ahead of the `@import` rules that follow them. (by [@alexander-akait](https://github.com/alexander-akait) in [#23811](https://github.com/webpack/webpack/pull/23811))

- Track imports of TypeScript build dependencies, skipping type-only imports. (by [@alexander-akait](https://github.com/alexander-akait) in [#23767](https://github.com/webpack/webpack/pull/23767))

- Skip unchanged external export mappings and reject module externals in classic workers. (by [@bjohansebas](https://github.com/bjohansebas) in [#23739](https://github.com/webpack/webpack/pull/23739))

- Keep `delete ns.x` on the namespace object when concatenating modules. (by [@bjohansebas](https://github.com/bjohansebas) in [#24131](https://github.com/webpack/webpack/pull/24131))

- Track build dependency imports and re-exports with escaped names. (by [@alexander-akait](https://github.com/alexander-akait) in [#23969](https://github.com/webpack/webpack/pull/23969))

- Assign ids to modules missing from the `SyncModuleIdsPlugin` file. (by [@alexander-akait](https://github.com/alexander-akait) in [#23808](https://github.com/webpack/webpack/pull/23808))

- Deprecate compiler, compilation and template fields that copy `options` values. (by [@alexander-akait](https://github.com/alexander-akait) in [#23913](https://github.com/webpack/webpack/pull/23913))

- Preserve binary bytes in inline asset URLs when base64 encoding is disabled. (by [@tushar-313](https://github.com/tushar-313) in [#23989](https://github.com/webpack/webpack/pull/23989))

- Stop the Node.js console from keeping the status state of every compiler. (by [@alexander-akait](https://github.com/alexander-akait) in [#23822](https://github.com/webpack/webpack/pull/23822))

- Preserve negative zero and overflowing numbers in bundled JSON modules. (by [@tushar-313](https://github.com/tushar-313) in [#24100](https://github.com/webpack/webpack/pull/24100))

- Rewrite member targets in object rest destructuring assignments. (by [@rf-liu](https://github.com/rf-liu) in [#24146](https://github.com/webpack/webpack/pull/24146))

- Escape percent signs in asset, page, hint, manifest, source map and CSS HMR URLs. (by [@alexander-akait](https://github.com/alexander-akait) in [#23878](https://github.com/webpack/webpack/pull/23878))

- Default `ProvideSharedPlugin` object `shareKey` values to their property key. (in [`336c2d0`](https://github.com/webpack/webpack/commit/336c2d0677e8f5381307117ea36c66f5c37b09ef))

- Report the error a `createModule` tap fails with instead of dropping it. (by [@alexander-akait](https://github.com/alexander-akait) in [#23849](https://github.com/webpack/webpack/pull/23849))

- Keep the quotes on a CSS font family named `default` when minifying. (by [@rohitbhoj8182-crypto](https://github.com/rohitbhoj8182-crypto) in [#23974](https://github.com/webpack/webpack/pull/23974))

- Keep value-first media ranges and `allow-discrete` valid for older CSS targets. (by [@bjohansebas](https://github.com/bjohansebas) in [#24028](https://github.com/webpack/webpack/pull/24028))

- Free the build that first loads a CSS, HTML or JavaScript syntax parser. (by [@alexander-akait](https://github.com/alexander-akait) in [#23852](https://github.com/webpack/webpack/pull/23852))

- Fix conditional imports, chained require side effects, promises and chunk names. (by [@bjohansebas](https://github.com/bjohansebas) in [#24130](https://github.com/webpack/webpack/pull/24130))

- Preserve corner shorthand order and Rec. 2020 colors when minifying CSS, with (by [@dependabot](https://github.com/apps/dependabot) in [#24149](https://github.com/webpack/webpack/pull/24149))
  legacy color fallbacks following CSS Color 4.

- Scope HTML CSS Module fragment links with ASCII whitespace. (by [@Pcmhacker-piro](https://github.com/Pcmhacker-piro) in [#24167](https://github.com/webpack/webpack/pull/24167))

- Free a compilation that parsed a `new URL()` once its build is done. (by [@alexander-akait](https://github.com/alexander-akait) in [#23854](https://github.com/webpack/webpack/pull/23854))

- Free a compilation with an ignored asset URL once its build is done. (by [@alexander-akait](https://github.com/alexander-akait) in [#23855](https://github.com/webpack/webpack/pull/23855))

- Free the build that first runs an ES module loader. (by [@alexander-akait](https://github.com/alexander-akait) in [#23861](https://github.com/webpack/webpack/pull/23861))

- Free the previous build when a rebuild reuses a module with warnings or errors. (by [@alexander-akait](https://github.com/alexander-akait) in [#23863](https://github.com/webpack/webpack/pull/23863))

- Free a build whose concatenated root module a rebuild leaves out. (by [@alexander-akait](https://github.com/alexander-akait) in [#23881](https://github.com/webpack/webpack/pull/23881))

- Drop only the source types below `splitChunks.minSizeReduction` from a split. (by [@hai-x](https://github.com/hai-x) in [#23907](https://github.com/webpack/webpack/pull/23907))

- Parse a shared range with `v` after an operator or `*` before a comparator. (by [@rohitbhoj8182-crypto](https://github.com/rohitbhoj8182-crypto) in [#23990](https://github.com/webpack/webpack/pull/23990))

- Report universal wasm loading that emits `import.meta` into a script. (by [@alexander-akait](https://github.com/alexander-akait) in [#23982](https://github.com/webpack/webpack/pull/23982))

- Hash long strings with emoji at a chunk boundary the same as their UTF-8 bytes. (by [@alexander-akait](https://github.com/alexander-akait) in [#24010](https://github.com/webpack/webpack/pull/24010))

- Fix ContextReplacementPlugin path matching and chunk "01" matching chunk 1. (by [@alexander-akait](https://github.com/alexander-akait) in [#24016](https://github.com/webpack/webpack/pull/24016))

- Try a federated module again on the next import() after its load failed. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#24053](https://github.com/webpack/webpack/pull/24053))

- Invalidate cached resolutions when a symlink points to another file. (by [@alexander-akait](https://github.com/alexander-akait) in [#24011](https://github.com/webpack/webpack/pull/24011))

- Reduce JavaScript printer work, allocations and retained memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#23492](https://github.com/webpack/webpack/pull/23492))

- Speed up JavaScript parsing. (by [@alexander-akait](https://github.com/alexander-akait) in [#23493](https://github.com/webpack/webpack/pull/23493))

- Speed up CSS minification of long comma-separated values and custom properties. (by [@alexander-akait](https://github.com/alexander-akait) in [#23521](https://github.com/webpack/webpack/pull/23521))

- Speed up HTML parsing. (by [@alexander-akait](https://github.com/alexander-akait) in [#23579](https://github.com/webpack/webpack/pull/23579))

- Rename the CSS `TokenStream` to `Tokenizer` and unify syntax-layer class names. (by [@alexander-akait](https://github.com/alexander-akait) in [#23609](https://github.com/webpack/webpack/pull/23609))

- Parse concatenated scopes and stringify large source maps on threads. (by [@alexander-akait](https://github.com/alexander-akait) in [#23844](https://github.com/webpack/webpack/pull/23844))

- Free the build that started the lazy compilation backend once a rebuild ends. (by [@alexander-akait](https://github.com/alexander-akait) in [#23895](https://github.com/webpack/webpack/pull/23895))

- Free the build that fetched an HTTP redirect or unchanged response once the compiler closes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23939](https://github.com/webpack/webpack/pull/23939))

- Let a compiler or multi-compiler run again after a plugin throws synchronously during `run`, instead of failing with "You ran Webpack twice". (by [@alexander-akait](https://github.com/alexander-akait) in [#23953](https://github.com/webpack/webpack/pull/23953))

- Ignore modules a stray `importModule` adds after its build sealed, instead of crashing the next build and keeping both alive. (by [@alexander-akait](https://github.com/alexander-akait) in [#23968](https://github.com/webpack/webpack/pull/23968))

- Write the `ProfilingPlugin` trace when watching closes, and free its past builds. (by [@alexander-akait](https://github.com/alexander-akait) in [#23978](https://github.com/webpack/webpack/pull/23978))

- Stop a child compiler that runs on its own from starting the cache idle timer. (by [@alexander-akait](https://github.com/alexander-akait) in [#23978](https://github.com/webpack/webpack/pull/23978))

- Emit a module library's star reexports in source order, not resolution order. (by [@alexander-akait](https://github.com/alexander-akait) in [#24073](https://github.com/webpack/webpack/pull/24073))

- Fold more code in one minify pass, including imports and unused declarations. (by [@alexander-akait](https://github.com/alexander-akait) in [#23495](https://github.com/webpack/webpack/pull/23495))

- Preserve valid update, assignment and destructuring targets when minifying. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23573](https://github.com/webpack/webpack/pull/23573))

- Preserve block braces when dropping a label during JavaScript minification. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23636](https://github.com/webpack/webpack/pull/23636))

- Preserve comparison precedence when minifying switch statements. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23638](https://github.com/webpack/webpack/pull/23638))

- Preserve destructuring assignment targets when minifying JavaScript. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23635](https://github.com/webpack/webpack/pull/23635))

- Keep each compiler's hash function its own, and hash module ids with it. (by [@alexander-akait](https://github.com/alexander-akait) in [#23486](https://github.com/webpack/webpack/pull/23486))

- Keep chunk hashes stable when a cached build restores modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#23815](https://github.com/webpack/webpack/pull/23815))

- Read and write text in the encoding of an HTML page not in UTF-8. (by [@alexander-akait](https://github.com/alexander-akait) in [#23501](https://github.com/webpack/webpack/pull/23501))

- Warn when a file is emitted, copied or cleaned outside of output.path. (by [@alexander-akait](https://github.com/alexander-akait) in [#23504](https://github.com/webpack/webpack/pull/23504))

- Stabilize XML fuzz idempotence across merged text runs. (by [@alexander-akait](https://github.com/alexander-akait) in [#23524](https://github.com/webpack/webpack/pull/23524))

- Keep the latest hot update outside of output.path until a newer one replaces it. (by [@alexander-akait](https://github.com/alexander-akait) in [#23507](https://github.com/webpack/webpack/pull/23507))

- Reject an unsupported output.hashDigest and warn on base64 digests in filenames. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23929](https://github.com/webpack/webpack/pull/23929))

- Remove every hash from source map manifest keys and keep maps whose keys collide. (by [@alexander-akait](https://github.com/alexander-akait) in [#23904](https://github.com/webpack/webpack/pull/23904))

- Treat a file written through a link out of output.path as written outside of it. (by [@alexander-akait](https://github.com/alexander-akait) in [#23511](https://github.com/webpack/webpack/pull/23511))

- Check linked output files before writing and clean their actual destinations. (by [@alexander-akait](https://github.com/alexander-akait) in [#23520](https://github.com/webpack/webpack/pull/23520))

- Keep tagged templates and escapes of a script inlined into a non-UTF-8 page. (by [@alexander-akait](https://github.com/alexander-akait) in [#23522](https://github.com/webpack/webpack/pull/23522))

- Give a CSS module's classes one name per file by default. (by [@alexander-akait](https://github.com/alexander-akait) in [#23702](https://github.com/webpack/webpack/pull/23702))

- Put composed rules in CSS text and sheet modules, and external @import in text. (by [@alexander-akait](https://github.com/alexander-akait) in [#23531](https://github.com/webpack/webpack/pull/23531))

- Keep an HTML module script deferred when it loads a classic chunk. (by [@alexander-akait](https://github.com/alexander-akait) in [#23648](https://github.com/webpack/webpack/pull/23648))

- Reload the page under HMR when an HTML entry page changes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23655](https://github.com/webpack/webpack/pull/23655))

- Hand an imported HTML string's hot update to its importer's accept handler. (by [@alexander-akait](https://github.com/alexander-akait) in [#23660](https://github.com/webpack/webpack/pull/23660))

- Hot-update the stylesheets an HTML entry links, relative `<link>` URLs included. (by [@alexander-akait](https://github.com/alexander-akait) in [#23661](https://github.com/webpack/webpack/pull/23661))

- Keep a script's library export and an unextracted HTML entry intact under HMR. (by [@alexander-akait](https://github.com/alexander-akait) in [#23663](https://github.com/webpack/webpack/pull/23663))

- Minify an HTML page parsed with `parser.html.as` in that element's context. (by [@alexander-akait](https://github.com/alexander-akait) in [#24047](https://github.com/webpack/webpack/pull/24047))

- Type JavaScript minimizer options, experiments and plugin instances. (by [@alexander-akait](https://github.com/alexander-akait) in [#23487](https://github.com/webpack/webpack/pull/23487))

- Reuse decoded module references, incoming connections, concatenation lists and unchanged inner-module scope analysis when concatenating modules, with fewer allocations. (by [@bjohansebas](https://github.com/bjohansebas) in [#23482](https://github.com/webpack/webpack/pull/23482))

- Type the JavaScript minimizer's compress, mangle and source map options. (by [@alexander-akait](https://github.com/alexander-akait) in [#23505](https://github.com/webpack/webpack/pull/23505))

- Keep a rest array a class instance field reads shared when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#23512](https://github.com/webpack/webpack/pull/23512))

- Build a SortableSet faster, and keep its order and caches across no-op changes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23510](https://github.com/webpack/webpack/pull/23510))

- Speed up storing and restoring the persistent cache, and shrink its packs. (by [@hai-x](https://github.com/hai-x) in [#23526](https://github.com/webpack/webpack/pull/23526))

- Reduce repeated JavaScript minifier work, eval scans and source-map allocations. (by [@alexander-akait](https://github.com/alexander-akait) in [#23544](https://github.com/webpack/webpack/pull/23544))

- Reduce import allocations and repeated star-reexport copying, lookups and analysis. (by [@alexander-akait](https://github.com/alexander-akait) in [#23594](https://github.com/webpack/webpack/pull/23594))

- Preserve HTML, minified markup and ESM semantics, including `@@webpack` text and export names. (by [@alexander-akait](https://github.com/alexander-akait) in [#23589](https://github.com/webpack/webpack/pull/23589))

- Restore a cached ParserPosition as a ParserPosition. (by [@alexander-akait](https://github.com/alexander-akait) in [#23577](https://github.com/webpack/webpack/pull/23577))

- Type `module.hot.data` and the minifier's `sourceMap.content` precisely. (by [@alexander-akait](https://github.com/alexander-akait) in [#23577](https://github.com/webpack/webpack/pull/23577))

- Reduce build memory and rebuild allocations in resolution and code generation. (by [@alexander-akait](https://github.com/alexander-akait) in [#23742](https://github.com/webpack/webpack/pull/23742))

- Resolve each module name once when sorting modules by full name. (by [@g4lb](https://github.com/g4lb) in [#23586](https://github.com/webpack/webpack/pull/23586))

- Type SortableSet caches and drop the minifier's unread `sourceMap` option type. (by [@alexander-akait](https://github.com/alexander-akait) in [#23592](https://github.com/webpack/webpack/pull/23592))

- Type plugin fields on stats groups, parser state and module build info/meta. (by [@alexander-akait](https://github.com/alexander-akait) in [#23602](https://github.com/webpack/webpack/pull/23602))

- Keep strings, comments and names from turning into code in generated JavaScript. (by [@alexander-akait](https://github.com/alexander-akait) in [#23606](https://github.com/webpack/webpack/pull/23606))

- Let plugins type the parser and generator of their own module types. (by [@alexander-akait](https://github.com/alexander-akait) in [#23608](https://github.com/webpack/webpack/pull/23608))

- Keep CSS text as text and bound the work one stylesheet can cause. (by [@alexander-akait](https://github.com/alexander-akait) in [#23611](https://github.com/webpack/webpack/pull/23611))

- Fold string and array index reads on collapsed variables. (by [@sparsh-Tyagi01](https://github.com/sparsh-Tyagi01) in [#23614](https://github.com/webpack/webpack/pull/23614))

- Type code generation, generators, parsers and runtime modules with built and attached module types. (by [@alexander-akait](https://github.com/alexander-akait) in [#24045](https://github.com/webpack/webpack/pull/24045))

- Decide a conditional CSS `@import` cycle per import path for every `exportType`, so a stylesheet shared by several paths keeps its conditions on those where the import is no cycle, whichever path resolves first. (by [@alexander-akait](https://github.com/alexander-akait) in [#23621](https://github.com/webpack/webpack/pull/23621))

- Fold template and RegExp property reads on collapsed variables. (by [@alexander-akait](https://github.com/alexander-akait) in [#23662](https://github.com/webpack/webpack/pull/23662))

- Preserve JavaScript syntax and behavior during minification. (by [@alexander-akait](https://github.com/alexander-akait) in [#23626](https://github.com/webpack/webpack/pull/23626))

- Resolve each request once per directory and compilation, and a missing one once more for its error. (by [@alexander-akait](https://github.com/alexander-akait) in [#23628](https://github.com/webpack/webpack/pull/23628))

- Type rule parser, generator and loader options and preparsed ASTs. (by [@alexander-akait](https://github.com/alexander-akait) in [#23656](https://github.com/webpack/webpack/pull/23656))

- Keep parentheses on folded values, including values read through an alias. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23686](https://github.com/webpack/webpack/pull/23686))

- Skip building side-effect-free modules that only bare imports reach. (by [@hai-x](https://github.com/hai-x) in [#23670](https://github.com/webpack/webpack/pull/23670))

- Preserve reads of non-writable global values after assignments. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23687](https://github.com/webpack/webpack/pull/23687))

- Let plugins name the stats hook types of keys no registry lists. (by [@alexander-akait](https://github.com/alexander-akait) in [#23667](https://github.com/webpack/webpack/pull/23667))

- Refresh a whole-namespace import of a CommonJS module on an accepted hot update. (by [@alexander-akait](https://github.com/alexander-akait) in [#23681](https://github.com/webpack/webpack/pull/23681))

- Fix minified labeled functions and functions reading their own `length`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23678](https://github.com/webpack/webpack/pull/23678))

- Keep reads before a merged variable initializer completes. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23688](https://github.com/webpack/webpack/pull/23688))

- Preserve minified statements, binding reads, catch scopes and astral identifiers. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23708](https://github.com/webpack/webpack/pull/23708))

- Type the env and argv webpack-cli passes to a function style configuration. (by [@alexander-akait](https://github.com/alexander-akait) in [#23690](https://github.com/webpack/webpack/pull/23690))

- Read script tags as browsers do and escape inlined scripts and HMR names. (by [@alexander-akait](https://github.com/alexander-akait) in [#23707](https://github.com/webpack/webpack/pull/23707))

- Minify labeled loop heads, own-label `continue`, computed shorthands and `let`s. (by [@alexander-akait](https://github.com/alexander-akait) in [#23701](https://github.com/webpack/webpack/pull/23701))

- Keep parentheses around assignments in merged JavaScript guards. (by [@alexander-akait](https://github.com/alexander-akait) in [#24012](https://github.com/webpack/webpack/pull/24012))

- Preserve guards when minifying statements with regular expressions. (by [@alexander-akait](https://github.com/alexander-akait) in [#23988](https://github.com/webpack/webpack/pull/23988))

- Keep workers of different scripts with the same name in separate entrypoints. (by [@alexander-akait](https://github.com/alexander-akait) in [#23705](https://github.com/webpack/webpack/pull/23705))

- Fix script tag reuse for any JavaScript type, AMD arrays from DefinePlugin and import.meta.resolve. (by [@alexander-akait](https://github.com/alexander-akait) in [#23712](https://github.com/webpack/webpack/pull/23712))

- Fold inlined sequence calls in one minify pass and add Parser#readsText. (by [@alexander-akait](https://github.com/alexander-akait) in [#23721](https://github.com/webpack/webpack/pull/23721))

- Minify `x*1` to `+x`, `switch` statements with a `default` to `||`, string additions to one run, and drop names anonymous functions only get from their place unless kept. (by [@dependabot](https://github.com/apps/dependabot) in [#23730](https://github.com/webpack/webpack/pull/23730))

- Fold loop and if tests of inlined calls, returning ifs too, in one minify pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#23729](https://github.com/webpack/webpack/pull/23729))

- Fold more minified code in one pass, such as a switch or loop testing a call or a call in place in a block. (by [@alexander-akait](https://github.com/alexander-akait) in [#23755](https://github.com/webpack/webpack/pull/23755))

- Type the serializer contexts, the CLI configuration and DLL build meta. (by [@alexander-akait](https://github.com/alexander-akait) in [#23749](https://github.com/webpack/webpack/pull/23749))

- Minify `if (t) return a; var b = c; return b` to one `return`, and an empty function's call read as a member's object to `(void 0)`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23774](https://github.com/webpack/webpack/pull/23774))

- Type the remaining unknown and object values by what they hold. (by [@alexander-akait](https://github.com/alexander-akait) in [#23761](https://github.com/webpack/webpack/pull/23761))

- Fold minified blocks and guards in one pass and keep negated folded calls whole. (by [@alexander-akait](https://github.com/alexander-akait) in [#23797](https://github.com/webpack/webpack/pull/23797))

- Print more minify folds in one pass, including logical `if` after body folds. (by [@alexander-akait](https://github.com/alexander-akait) in [#23920](https://github.com/webpack/webpack/pull/23920))

- Warn on import attributes no rule handles and reject named `type: "json"` imports. (by [@alexander-akait](https://github.com/alexander-akait) in [#23804](https://github.com/webpack/webpack/pull/23804))

- Fold constant objects, int32 identities and calls of moved functions in one minify pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#23798](https://github.com/webpack/webpack/pull/23798))

- Mark scripts and stylesheets a non-UTF-8 page loads as UTF-8. (by [@alexander-akait](https://github.com/alexander-akait) in [#23825](https://github.com/webpack/webpack/pull/23825))

- Every module keeps the charset it declares (a byte order mark, `@charset`, `<meta charset>`) in `buildInfo.charset`, and a page passes its own to the files it loads as `info.charset` in their asset info: the CSS minifier writes no `@charset` for a stylesheet only pages in UTF-8 load, and always writes it for one a UTF-16 page loads. (by [@alexander-akait](https://github.com/alexander-akait) in [#23837](https://github.com/webpack/webpack/pull/23837))

- Minify an HTML page that declares an encoding other than UTF-8, such as Shift_JIS or ISO-8859-1, writing it back in its own encoding, instead of leaving it as written with a warning. (by [@alexander-akait](https://github.com/alexander-akait) in [#23853](https://github.com/webpack/webpack/pull/23853))

- Drop unused code, and fold int32 constants, bigint truth and literal reads. (by [@alexander-akait](https://github.com/alexander-akait) in [#23919](https://github.com/webpack/webpack/pull/23919))

- Preserve `this` on re-exported namespace calls with `strictThisContextOnImports`. (by [@rf-liu](https://github.com/rf-liu) in [#23875](https://github.com/webpack/webpack/pull/23875))

- Keep compilations, plugins and errors on one V8 hidden class. (by [@alexander-akait](https://github.com/alexander-akait) in [#23948](https://github.com/webpack/webpack/pull/23948))

- Preserve ES module namespace identity when multiple modules import it. (by [@0Cymantek0](https://github.com/0Cymantek0) in [#23914](https://github.com/webpack/webpack/pull/23914))

- Include `dataUrl.encoding` false values in `AssetGenerator` module hashes. (in [`a998379`](https://github.com/webpack/webpack/commit/a998379e7736caa05036ac7ed6cb09544f52a18e))

- Keep a `{ __proto__ }` shorthand an own property when webpack rewrites its value. (by [@bjohansebas](https://github.com/bjohansebas) in [#24025](https://github.com/webpack/webpack/pull/24025))

- Keep variables in a value passed to an inlined identity function when minifying. (by [@rohitbhoj8182-crypto](https://github.com/rohitbhoj8182-crypto) in [#23997](https://github.com/webpack/webpack/pull/23997))

- Preserve function and class names when minifying. (by [@rehaanajani](https://github.com/rehaanajani) in [#24083](https://github.com/webpack/webpack/pull/24083))

- Preserve coercion in discarded loose equality and computed instance keys. (by [@alexander-akait](https://github.com/alexander-akait) in [#24064](https://github.com/webpack/webpack/pull/24064))

- Keep short string references and preserve coercion and class heritage checks. (by [@alexander-akait](https://github.com/alexander-akait) in [#24078](https://github.com/webpack/webpack/pull/24078))

- Replace Node.js path and url with faster helpers that also run in browsers. (by [@alexander-akait](https://github.com/alexander-akait) in [#24071](https://github.com/webpack/webpack/pull/24071))

- Keep script globals and optional deletes when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#24156](https://github.com/webpack/webpack/pull/24156))

- Speed up cycle detection for code generation dependencies. (by [@alexander-akait](https://github.com/alexander-akait) in [#24009](https://github.com/webpack/webpack/pull/24009))

- Minify equalities with the constant last, and fold more conditionals and `if`s. (by [@aryanraj45](https://github.com/aryanraj45) in [#23994](https://github.com/webpack/webpack/pull/23994))

- Reduce one-pass JavaScript minifier gaps while preserving coercion effects. (by [@alexander-akait](https://github.com/alexander-akait) in [#24091](https://github.com/webpack/webpack/pull/24091))

- Treat short-circuited optional chains as `undefined` when folding and replacing. (by [@alexander-akait](https://github.com/alexander-akait) in [#24088](https://github.com/webpack/webpack/pull/24088))

- Record placeholders and markers where they are written instead of scanning code. (by [@alexander-akait](https://github.com/alexander-akait) in [#24096](https://github.com/webpack/webpack/pull/24096))

- Skip more text scans for HTML and CSS placeholders and inlined CSS urls when none was written. (by [@alexander-akait](https://github.com/alexander-akait) in [#24105](https://github.com/webpack/webpack/pull/24105))

- Reuse a factorization result when the same request is resolved again. (by [@alexander-akait](https://github.com/alexander-akait) in [#24160](https://github.com/webpack/webpack/pull/24160))

- Fold more calls, dead-code vars, else-if chains and guarded returns in one pass. (by [@aryanraj45](https://github.com/aryanraj45) in [#24179](https://github.com/webpack/webpack/pull/24179))

  <!-- cspell:ignore aryanraj -->

- Update enhanced-resolve to 5.27.2 to fix resolver hangs, crashes and leaks. (by [@alexander-akait](https://github.com/alexander-akait) in [#23770](https://github.com/webpack/webpack/pull/23770))

- Update minimizer-webpack-plugin to 5.16.1 to minify on threads and free builds. (by [@alexander-akait](https://github.com/alexander-akait) in [#23812](https://github.com/webpack/webpack/pull/23812))

- Update tapable to 2.3.5 and type `runtimeRequirementInTree` taps that bail. (by [@alexander-akait](https://github.com/alexander-akait) in [#23809](https://github.com/webpack/webpack/pull/23809))

- Escape inline loaders in context requests from `experiments.buildHttp` content. (by [@alexander-akait](https://github.com/alexander-akait) in [#23910](https://github.com/webpack/webpack/pull/23910))

- Keep builds bounded on unusual inputs: HTML nested deeply, a relative `<base href>` with many directories, deeply nested `<iframe srcdoc>` frames, long whitespace runs in style attributes, `.env` files and version ranges, long queries in hint requests and asset names, many globstars in `import.meta.glob` and symlinked directories in a context. A trailing `**` in a glob now matches every level below it, in `import.meta.glob` exclusions and the copy plugin alike. An extracted source map with invalid fields is dropped with a warning instead of crashing the build, and the lazy compilation backend answers and closes requests it does not serve. (by [@alexander-akait](https://github.com/alexander-akait) in [#23654](https://github.com/webpack/webpack/pull/23654))

- Keep a CSS stylesheet imported under conditions identified as before, and keep an acyclic chain of conditional `@import`s from making a copy per import path: a conditional cycle is now decided from the importer and the chain of conditions it was imported under, so the build stays the same whichever path resolves first. (by [@alexander-akait](https://github.com/alexander-akait) in [#23643](https://github.com/webpack/webpack/pull/23643))

- Decide and order a conditional CSS `@import` cycle by the import routes that repeat no stylesheet: an import is kept only where such a route takes it, and a stylesheet is placed where such a route first reaches it, for linked and merged (`text`, `css-style-sheet`) output alike. (by [@alexander-akait](https://github.com/alexander-akait) in [#23647](https://github.com/webpack/webpack/pull/23647))

- Keep `local()` in a CSS Modules `@font-face` `src` as the native font function. (by [@Godzy-Me](https://github.com/Godzy-Me) in [#24014](https://github.com/webpack/webpack/pull/24014))

- Reduce one-pass JavaScript output, including private stores and spread calls. (by [@rohitbhoj8182-crypto](https://github.com/rohitbhoj8182-crypto) in [#24125](https://github.com/webpack/webpack/pull/24125))

  <!-- cspell:ignore rohitbhoj -->

- Give an inline `<style module>` its own page's names when another page holds the same text, and scope same-page fragments correctly under a base and after renaming. (by [@alexander-akait](https://github.com/alexander-akait) in [#23658](https://github.com/webpack/webpack/pull/23658))

- Write a stylesheet that an inline `<style>`, or a `text` or `css-style-sheet` stylesheet, `@import`s into that text only, instead of also into an unused JavaScript module. A page with such a `<style>` and an inline `<script>` no longer fails with "Multiple chunks emit assets to the same filename". (by [@alexander-akait](https://github.com/alexander-akait) in [#23971](https://github.com/webpack/webpack/pull/23971))

- Name the `LoaderOptionsPlugin` argument type once, as `LoaderOptionsPluginArgument`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23848](https://github.com/webpack/webpack/pull/23848))

- Validate loader options once per distinct schema and options in a build, and remember options that passed in the persistent cache, so a warm build loads no schema validator for them. (by [@alexander-akait](https://github.com/alexander-akait) in [#23763](https://github.com/webpack/webpack/pull/23763))

- Read a `!` in a path, a wasm import name, an evaluated `__dirname` (also in `hot.accept` and `import.meta.resolve`) or an encoded CSS url as part of the name rather than as loader syntax, keep import attributes on `hot.accept`, and make `buildHttp` match its cache directory however it is spelled, keep loader syntax out of fetched code's requests, check locked redirects against `allowedUris`, send plain http through the proxy, report interrupted responses and a 304 without a cached result, and change locked content or its cache policy only on upgrade. (by [@alexander-akait](https://github.com/alexander-akait) in [#23680](https://github.com/webpack/webpack/pull/23680))

- Report a threaded loader's error without its "Loader thread (worker N)" prefix, so the bundle, stats and content hash match a build with threads off. (by [@aryanraj45](https://github.com/aryanraj45) in [#23813](https://github.com/webpack/webpack/pull/23813))

- Keep a loader chain on the main thread when a `readResource` interceptor is registered, so the interceptor runs. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#24041](https://github.com/webpack/webpack/pull/24041))

- Minify JavaScript nested 1000 deep, such as a 1000-term `a+a+…` chain, without running out of stack. (by [@alexander-akait](https://github.com/alexander-akait) in [#23820](https://github.com/webpack/webpack/pull/23820))

- Minify in one pass dropped labels in `?:` branches, functions or classes a `return` or `throw` gives, `if(t)return x;a();return y` as `return t?x:(a(),y)` and comparisons guarding the expressions after them, and no longer print a branch opening with a dropped label as an invalid `?{…}:`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23856](https://github.com/webpack/webpack/pull/23856))

- Minify in one pass a label on a `var`, and a run of `if`s that exit before several statements. (by [@alexander-akait](https://github.com/alexander-akait) in [#23823](https://github.com/webpack/webpack/pull/23823))

- Minify in one pass a write of an object to a local whose one read follows, such as `s={a:s};return s` as `return{a:s}`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23840](https://github.com/webpack/webpack/pull/23840))

- Minify in one pass an `if` whose body runs expressions before returning a value, and keep the statements of an asm.js `if` apart where they printed as an invalid `?:`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23839](https://github.com/webpack/webpack/pull/23839))

- Minify in one pass what a second pass still folded: `Object.keys({…})[i]`, a computed key built from a pure `||`, constant calls nested in constant calls, identity calls passing extra arguments that run code or a function called in place, a function whose body returns after statements printing nothing, `typeof` of a class's alias, a loop's call passing a name only its function writes, a loop head's `let` read once, sliced or negated array literals and guards ending in an assignment, and never print `void 0.x` for a read past an array's end. (by [@aryanraj45](https://github.com/aryanraj45) in [#23899](https://github.com/webpack/webpack/pull/23899))

- Preserve the value of a returned comma expression when inlining a callback, and stop folding `"key" in` a CommonJS default import. (by [@aryanraj45](https://github.com/aryanraj45) in [#24181](https://github.com/webpack/webpack/pull/24181))

  <!-- cspell:ignore aryanraj -->

- Minify unread template comparisons, arithmetic and `delete`s in one pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#23879](https://github.com/webpack/webpack/pull/23879))

- Keep emitted, cleaned and copied files where their names say: refuse an asset name with a null character or a copied link that differs from another asset only in casing, keep backslashes in copied file names on POSIX, collapse repeated slashes in chunk names, and fix web manifest icon URLs, manifest key collisions, CSS source map comments and control characters in linking errors. (by [@alexander-akait](https://github.com/alexander-akait) in [#23671](https://github.com/webpack/webpack/pull/23671))

- Take an automatic `publicPath` from `document.baseURI` when there is no current script instead of scanning the page's scripts, ignore inherited keys in chunk file name lookups, keep `output.charset` for classic scripts under `futureDefaults`, decode `data:` URL scripts and stylesheets in their declared charset, keep remote scripts and module preloads pinned by `integrity` as written, give extracted inline scripts `crossorigin`, `integrity` and (on non-UTF-8 pages) `charset`, merge only inline scripts with the same `nonce`, keep an HTML page's UTF-8 byte order mark, and keep each page's own html options after renaming or when its module moves to another chunk. (by [@alexander-akait](https://github.com/alexander-akait) in [#23695](https://github.com/webpack/webpack/pull/23695))

- Type the minifier's `compress.globalDefs` (and its alias `global_defs`) as the values it reads, by name, instead of any object. (by [@alexander-akait](https://github.com/alexander-akait) in [#23841](https://github.com/webpack/webpack/pull/23841))

- Keep the page runtime loading when page elements shadow globals, and fix generated code for scoping, concatenation, re-exports, entries, module ids, source map comments and HTML pages. (by [@alexander-akait](https://github.com/alexander-akait) in [#23664](https://github.com/webpack/webpack/pull/23664))

- Run threads loaders inline when a worker runs out of memory, instead of failing. (by [@alexander-akait](https://github.com/alexander-akait) in [#23945](https://github.com/webpack/webpack/pull/23945))

- Let a loader's `importModule` take the type of the module's exports, as in `this.importModule<MyExports>(request)`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23814](https://github.com/webpack/webpack/pull/23814))

- Export `ExecuteModuleResult` and let it take the type of the module's exports, so a `compilation.executeModule` callback can name it as `ExecuteModuleResult<MyExports>`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23819](https://github.com/webpack/webpack/pull/23819))

- Type variable tag data and loader data with augmentable `KnownTagDataTypes` and `KnownLoaderData` registries, and keep merged entries of `KnownTagDataTypes` and `KnownPreparsedAsts` in the published types. (by [@alexander-akait](https://github.com/alexander-akait) in [#23803](https://github.com/webpack/webpack/pull/23803))

- Keep workers, lazy chunks and the runtime chunk apart when they share a name, run a worker named like its entry when that entry has no runtime, and keep context modules apart for glob lists that differ only in commas, for `new URL()` and `require.context()` over one directory, for directory names holding `#`, and for lazy proxies in a strict layer. (by [@alexander-akait](https://github.com/alexander-akait) in [#23676](https://github.com/webpack/webpack/pull/23676))

## 5.113.0

### Minor Changes

- Treat pure CommonJS exports and `require()` of pure modules as side-effect free. (by [@hai-x](https://github.com/hai-x) in [#21937](https://github.com/webpack/webpack/pull/21937))

- Add `compilation.hooks.chunkHashDependencies` for chunks naming other chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#22810](https://github.com/webpack/webpack/pull/22810))

- Add a `sourceTest` condition to `use` items; match `/g` regexps reliably. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#23029](https://github.com/webpack/webpack/pull/23029))

- Add optional SVG minification and preserve XML values and HTML style boundaries. (by [@alexander-akait](https://github.com/alexander-akait) in [#22692](https://github.com/webpack/webpack/pull/22692))

- Allow `usedExports` and `mangleExports` with `cacheUnaffected`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23337](https://github.com/webpack/webpack/pull/23337))

- Add an `updateManifest` HMR hook so plugins add their own hot update data. (by [@alexander-akait](https://github.com/alexander-akait) in [#23008](https://github.com/webpack/webpack/pull/23008))

- Add a `transport` hook to `webpack.hmr.LazyCompilationPlugin`, so a development server can serve the lazy compilation backend from its own server, and pass the options it settles on to a custom backend, which can bring its own client. (by [@alexander-akait](https://github.com/alexander-akait) in [#23435](https://github.com/webpack/webpack/pull/23435))

- Restore deep import paths Module Federation loads and expose its helpers. (by [@alexander-akait](https://github.com/alexander-akait) in [#22934](https://github.com/webpack/webpack/pull/22934))

- Load Node.js builtins in ESM output through `process.getBuiltinModule()`, warning where a universal target can't. (by [@alexander-akait](https://github.com/alexander-akait) in [#23162](https://github.com/webpack/webpack/pull/23162))

- Make the `MultiCompiler` `done` hook async; its sync `call` is deprecated. (by [@alexander-akait](https://github.com/alexander-akait) in [#23023](https://github.com/webpack/webpack/pull/23023))

- Add a faster JavaScript `SourceProcessor` and drop `printer.load()`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22815](https://github.com/webpack/webpack/pull/22815))

- Add `parseErrors` and every `ecmaVersion`; remove `JavascriptParser.extend`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22881](https://github.com/webpack/webpack/pull/22881))

- Type a `<style lang>` or `<script lang>` body as its language's files. (by [@alexander-akait](https://github.com/alexander-akait) in [#22940](https://github.com/webpack/webpack/pull/22940))

- Scope HTML `class` and `id` with a `<style module>` or linked CSS module. (by [@alexander-akait](https://github.com/alexander-akait) in [#23279](https://github.com/webpack/webpack/pull/23279))

- Let JavaScript parser hook taps read nodes through the path with `path: true`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23234](https://github.com/webpack/webpack/pull/23234))

- Let CSS visitors replace nodes and read value ranges, and minify CSS faster. (by [@alexander-akait](https://github.com/alexander-akait) in [#22886](https://github.com/webpack/webpack/pull/22886))

- Drop unread call arguments and fold `Object.keys` and `.length` when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#22871](https://github.com/webpack/webpack/pull/22871))

- Fix `delete (null ?? x)`, and drop unused catch bindings when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#22878](https://github.com/webpack/webpack/pull/22878))

- Merge branches spelling a key with and without quotes, drop the values an unread function called in place returns, write computed `NaN` and `null` keys as names, and drop `new` before `RegExp` of a BigInt when minifying. (by [@aryanraj45](https://github.com/aryanraj45) in [#22914](https://github.com/webpack/webpack/pull/22914))

- Fold `switch`es, literals, trims, `typeof`, number members; inline more; drop unread classes, dead code, `?.`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22897](https://github.com/webpack/webpack/pull/22897))

- Inline more calls, fold more, and merge imports and exports, when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#22909](https://github.com/webpack/webpack/pull/22909))

- Fold a value into what an `await` or `yield` hands over, and a function or object assigned to a name read once into that read, when minifying. (by [@aryanraj45](https://github.com/aryanraj45) in [#22920](https://github.com/webpack/webpack/pull/22920))

- Fold more values, tests and loop declarations when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#22919](https://github.com/webpack/webpack/pull/22919))

- Fold a pure call's value past another pure call when minifying. (by [@aryanraj45](https://github.com/aryanraj45) in [#22927](https://github.com/webpack/webpack/pull/22927))

- Write strings as templates when minifying where every one can be. (by [@alexander-akait](https://github.com/alexander-akait) in [#22923](https://github.com/webpack/webpack/pull/22923))

- Minify JavaScript in one `SourceProcessor` run, with source maps and beautify. (by [@alexander-akait](https://github.com/alexander-akait) in [#22995](https://github.com/webpack/webpack/pull/22995))

- Honor `pure_funcs`, `drop_console`, `global_defs`, `top_retain`, `unused` and `inline` in minify. (by [@alexander-akait](https://github.com/alexander-akait) in [#23042](https://github.com/webpack/webpack/pull/23042))

- Honor terser's `pure_getters` compress option in minify. (by [@aryanraj45](https://github.com/aryanraj45) in [#23391](https://github.com/webpack/webpack/pull/23391))

- Add `ancestor`, `replace` and `remove` to HTML syntax paths and `textOf` to CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#23420](https://github.com/webpack/webpack/pull/23420))

- Accept a function returning the schema, the name and data path of the errors and a check precompiled with `schema-utils precompile` in `this.getOptions(schema, configuration, check)`, as `compiler.validate` does, and let both take the check in the configuration's place. (by [@alexander-akait](https://github.com/alexander-akait) in [#22745](https://github.com/webpack/webpack/pull/22745))

- Accept camelCase JavaScript minify option names, keeping terser's as aliases. (by [@alexander-akait](https://github.com/alexander-akait) in [#23052](https://github.com/webpack/webpack/pull/23052))

- Fold more calls, constants and single-use values when minifying JavaScript, and print the `var`s Babel writes for default parameters as ES2015 default parameters where the output may use them. (by [@alexander-akait](https://github.com/alexander-akait) in [#23198](https://github.com/webpack/webpack/pull/23198))

- Minify calls, chains, literals, updates, dead/unused code; honor `keep_fargs`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23209](https://github.com/webpack/webpack/pull/23209))

- Add `output.allowOutside` to write, copy and clean files outside `output.path`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23278](https://github.com/webpack/webpack/pull/23278))

- Expose the scope analysis as `webpack.javascript.syntax.scopes`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23296](https://github.com/webpack/webpack/pull/23296))

- Scope HTML id references and read linked sheets that are CSS modules by rule. (by [@alexander-akait](https://github.com/alexander-akait) in [#23317](https://github.com/webpack/webpack/pull/23317))

- Support named HTML CSS modules and a `cssModules.attributes` parser option. (by [@alexander-akait](https://github.com/alexander-akait) in [#23317](https://github.com/webpack/webpack/pull/23317))

- Close SVG gaps with svgo, minify SVG spellings and whitespace by default. (by [@alexander-akait](https://github.com/alexander-akait) in [#23355](https://github.com/webpack/webpack/pull/23355))

- Add SVG options to inline stylesheets and remove chosen elements or attributes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23389](https://github.com/webpack/webpack/pull/23389))

- Join adjacent same-direction SVG path lines in structure cleanup. (by [@alexander-akait](https://github.com/alexander-akait) in [#23400](https://github.com/webpack/webpack/pull/23400))

- Hoist values all SVG group children share and write out exact integer exponents. (by [@alexander-akait](https://github.com/alexander-akait) in [#23412](https://github.com/webpack/webpack/pull/23412))

- Add `optimization.minimizeOptions.xml.comments` to choose which SVG and XML comments survive minification. (by [@alexander-akait](https://github.com/alexander-akait) in [#23415](https://github.com/webpack/webpack/pull/23415))

- Shorten SVG transforms that rotate about a point into one `rotate(angle x y)`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23417](https://github.com/webpack/webpack/pull/23417))

- Add `optimization.minimizeOptions.xml.convertTransforms` to recompose SVG transforms as the shortest equivalent list within the precision. (by [@alexander-akait](https://github.com/alexander-akait) in [#23419](https://github.com/webpack/webpack/pull/23419))

- Add `optimization.minimizeOptions.xml.removeOffCanvasPaths` to drop SVG paths wholly outside the root `viewBox`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23422](https://github.com/webpack/webpack/pull/23422))

- Add `optimization.minimizeOptions.xml.mergeDisjointPaths` to merge adjacent SVG paths whose bounds do not overlap. (by [@alexander-akait](https://github.com/alexander-akait) in [#23429](https://github.com/webpack/webpack/pull/23429))

- Add XML `applyTransforms`, `convertCurvesToArcs` and opt-in svgo-style cleanups such as `removeUnknownElements`, and shrink SVG paths. (by [@alexander-akait](https://github.com/alexander-akait) in [#23443](https://github.com/webpack/webpack/pull/23443))

- Read TypeScript in the JavaScript parser, so `experiments.typescript` parses once without Node.js's type stripping, and drop the experimental `TypeScriptPlugin`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23445](https://github.com/webpack/webpack/pull/23445))

### Patch Changes

- Fix inner graph dropping initializers that reference undeclared identifiers. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#23187](https://github.com/webpack/webpack/pull/23187))

- Always pass a dependency array to `define` in AMD library output. (by [@alexander-akait](https://github.com/alexander-akait) in [#23370](https://github.com/webpack/webpack/pull/23370))

- Fix a crash reading a module's size after a filesystem cache restore. (by [@alexander-akait](https://github.com/alexander-akait) in [#23481](https://github.com/webpack/webpack/pull/23481))

- Keep an outer `<a>` open when a nested `<a>` in a table cell closes another. (by [@alexander-akait](https://github.com/alexander-akait) in [#22881](https://github.com/webpack/webpack/pull/22881))

- Decode HTML asset URLs, fix `<base href>` and remote stylesheets, apply entry `html` options to pages. (by [@alexander-akait](https://github.com/alexander-akait) in [#22917](https://github.com/webpack/webpack/pull/22917))

- Fix loading WebAssembly from runtime chunks emitted in subdirectories. (by [@bjohansebas](https://github.com/bjohansebas) in [#22916](https://github.com/webpack/webpack/pull/22916))

- Fix `output.html.inline` output, custom license banners included, and keep embedded code a minifier fails on. (by [@alexander-akait](https://github.com/alexander-akait) in [#22992](https://github.com/webpack/webpack/pull/22992))

- Throw on a write to a concatenated import in sloppy mode and after SWC minifies. (by [@alexander-akait](https://github.com/alexander-akait) in [#23363](https://github.com/webpack/webpack/pull/23363))

- Skip work for activated lazy barrels and preserve unused nested imports. (by [@alexander-akait](https://github.com/alexander-akait) in [#22930](https://github.com/webpack/webpack/pull/22930))

- Parse CSS and HTML faster and let a `SourceProcessor` run nest another run. (by [@alexander-akait](https://github.com/alexander-akait) in [#23327](https://github.com/webpack/webpack/pull/23327))

- Honor an explicit zero stage in `BannerPlugin`. (by [@Eshiv-Pandey](https://github.com/Eshiv-Pandey) in [#23092](https://github.com/webpack/webpack/pull/23092))

- Preserve optional chains when renaming CommonJS export self-references. (by [@bjohansebas](https://github.com/bjohansebas) in [#22883](https://github.com/webpack/webpack/pull/22883))

- Fix builds failing when a CommonJS module re-exports an ES module in a cycle. (by [@zerotohero3](https://github.com/zerotohero3) in [#23090](https://github.com/webpack/webpack/pull/23090))

- Preserve stylesheet attributes and disabled state, and drop removed chunks' styles, during hot updates. (by [@bjohansebas](https://github.com/bjohansebas) in [#22911](https://github.com/webpack/webpack/pull/22911))

- Preserve request order when collecting asynchronous CSS on the server. (by [@bjohansebas](https://github.com/bjohansebas) in [#22913](https://github.com/webpack/webpack/pull/22913))

- Make external module identifiers independent of resolution order. (by [@bjohansebas](https://github.com/bjohansebas) in [#22891](https://github.com/webpack/webpack/pull/22891))

- Deduplicate identical synthetic module graph reasons. (by [@bjohansebas](https://github.com/bjohansebas) in [#23095](https://github.com/webpack/webpack/pull/23095))

- Preserve URL objects when resolving dynamic asset requests. (by [@bjohansebas](https://github.com/bjohansebas) in [#22884](https://github.com/webpack/webpack/pull/22884))

- Remove `sourceMappingURL` comments with `extractSourceMap` even when `devtool` is off. (by [@alexander-akait](https://github.com/alexander-akait) in [#23011](https://github.com/webpack/webpack/pull/23011))

- Load each runtime's own copy of a module whose used exports differ by runtime. (by [@riconnon](https://github.com/riconnon) in [#23369](https://github.com/webpack/webpack/pull/23369))

- Fix formatSize for fractional byte sizes below 1. (by [@faizan1250](https://github.com/faizan1250) in [#23204](https://github.com/webpack/webpack/pull/23204))

- Fix HMR when an update needs a chunk the client has not loaded, including ES module output. (by [@alexander-akait](https://github.com/alexander-akait) in [#22971](https://github.com/webpack/webpack/pull/22971))

- Fix `new URL(…, import.meta.url)` assets, workers and base URI edge cases. (by [@alexander-akait](https://github.com/alexander-akait) in [#23440](https://github.com/webpack/webpack/pull/23440))

- Create workers from an imported call listed as `fn() from module` in `worker`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23127](https://github.com/webpack/webpack/pull/23127))

- Replace `?` and `#` in chunk names, ids and asset names in filenames with `_`. (by [@bjohansebas](https://github.com/bjohansebas) in [#22885](https://github.com/webpack/webpack/pull/22885))

- Keep `MultiCompiler` watching usable when a child compiler is already running. (by [@alexander-akait](https://github.com/alexander-akait) in [#23041](https://github.com/webpack/webpack/pull/23041))

- Keep `compilation.namedChunks` pointing to existing chunks after chunks are merged or removed. (by [@hai-x](https://github.com/hai-x) in [#22954](https://github.com/webpack/webpack/pull/22954))

- Parse CSS, HTML, XML and JavaScript faster with less memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#23336](https://github.com/webpack/webpack/pull/23336))

- Reset the chunk graph when sealing a compilation again. (by [@bjohansebas](https://github.com/bjohansebas) in [#22888](https://github.com/webpack/webpack/pull/22888))

- Fix source map hashes for `file` fields and local `file:///` sources. (by [@alexander-akait](https://github.com/alexander-akait) in [#22941](https://github.com/webpack/webpack/pull/22941))

- Preserve falsy default exports from SystemJS externals. (by [@alexander-akait](https://github.com/alexander-akait) in [#23179](https://github.com/webpack/webpack/pull/23179))

- Fix WebAssembly filenames using the full hash in universal builds or next to a digest. (by [@bjohansebas](https://github.com/bjohansebas) in [#22912](https://github.com/webpack/webpack/pull/22912))

- Avoid unused external warnings for aliases sharing the same module. (by [@bjohansebas](https://github.com/bjohansebas) in [#22893](https://github.com/webpack/webpack/pull/22893))

- Pick up files added in a subdirectory of a recursive context in watch mode. (by [@alexander-akait](https://github.com/alexander-akait) in [#23285](https://github.com/webpack/webpack/pull/23285))

- Wait for async `done` taps before a watch rebuild invalidated during them. (by [@alexander-akait](https://github.com/alexander-akait) in [#23272](https://github.com/webpack/webpack/pull/23272))

- Keep HMR from aborting when a change only moves modules between the chunks an `import()` loads. (by [@alexander-akait](https://github.com/alexander-akait) in [#22982](https://github.com/webpack/webpack/pull/22982))

- Keep one namespace object for an ES module both imported and required. (by [@alexander-akait](https://github.com/alexander-akait) in [#23101](https://github.com/webpack/webpack/pull/23101))

- Track called imported members and avoid repeated namespace usage analysis. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#23155](https://github.com/webpack/webpack/pull/23155))

- Fix HMR for loading or newer-build chunks and siblings, and manifest errors. (by [@alexander-akait](https://github.com/alexander-akait) in [#22984](https://github.com/webpack/webpack/pull/22984))

- Load the stylesheet of a new chunk joining a loaded group on HMR update. (by [@alexander-akait](https://github.com/alexander-akait) in [#22985](https://github.com/webpack/webpack/pull/22985))

- Fix HMR cache, CSS order, rejected accepts, over-fetching and custom chunk ids. (by [@alexander-akait](https://github.com/alexander-akait) in [#22993](https://github.com/webpack/webpack/pull/22993))

- Avoid stack overflows and repeated scans when forming concatenation groups. (by [@alexander-akait](https://github.com/alexander-akait) in [#22947](https://github.com/webpack/webpack/pull/22947))

- Keep named chunk ids off `Object.prototype` keys such as `toString`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22993](https://github.com/webpack/webpack/pull/22993))

- Honor an empty `ManifestPlugin` prefix. (by [@Eshiv-Pandey](https://github.com/Eshiv-Pandey) in [#23091](https://github.com/webpack/webpack/pull/23091))

- Hold function keys of memory caches weakly so their entries can be collected. (by [@alexander-akait](https://github.com/alexander-akait) in [#23127](https://github.com/webpack/webpack/pull/23127))

- Count a lone CR and a CSS form feed as line breaks in CSS and HTML locations. (by [@alexander-akait](https://github.com/alexander-akait) in [#23289](https://github.com/webpack/webpack/pull/23289))

- Declare `@charset` for every stylesheet asset, never for embedded CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#23323](https://github.com/webpack/webpack/pull/23323))

- Keep strings, urls and escapes intact when minifying and rewriting CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#23300](https://github.com/webpack/webpack/pull/23300))

- Shorten a CSS number only to digits every engine lays out at the same pixel. (by [@dependabot](https://github.com/apps/dependabot) in [#23053](https://github.com/webpack/webpack/pull/23053))

- Keep the space before an SVG `data:` URL the CSS minifier rewrites. (by [@lazerg](https://github.com/lazerg) in [#22880](https://github.com/webpack/webpack/pull/22880))

- Fill `[local]` with the written name, pair grid lines, and inline `@value`s. (by [@alexander-akait](https://github.com/alexander-akait) in [#23199](https://github.com/webpack/webpack/pull/23199))

- Scope CSS module rules after an `@layer` statement or a nested bare `:global`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23114](https://github.com/webpack/webpack/pull/23114))

- Keep an escaped `:` in a CSS custom property name when dropping unused ones. (by [@alexander-akait](https://github.com/alexander-akait) in [#23038](https://github.com/webpack/webpack/pull/23038))

- Keep defined `undefined`, `NaN` and `Infinity` values safe from local bindings. (by [@alexander-akait](https://github.com/alexander-akait) in [#23252](https://github.com/webpack/webpack/pull/23252))

- Fix CSS, HTML and JavaScript parser divergences their own tests found. (by [@alexander-akait](https://github.com/alexander-akait) in [#22889](https://github.com/webpack/webpack/pull/22889))

- Restore prefetch hints from dependent entries that share a runtime. (by [@Luks3110](https://github.com/Luks3110) in [#23318](https://github.com/webpack/webpack/pull/23318))

- Keep the runtime a `require.ensure` callback needs when its block has no chunk. (by [@hai-x](https://github.com/hai-x) in [#21937](https://github.com/webpack/webpack/pull/21937))

- Fix CSS, HTML and JavaScript tokenizer divergences from their specs. (by [@alexander-akait](https://github.com/alexander-akait) in [#22872](https://github.com/webpack/webpack/pull/22872))

- Keep minified XML well-formed: close a cut-off CDATA, escape a bare `&`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22850](https://github.com/webpack/webpack/pull/22850))

- Follow CSS module `composes` chains of any depth. (by [@alexander-akait](https://github.com/alexander-akait) in [#23194](https://github.com/webpack/webpack/pull/23194))

- Keep a minified HTML page's meaning around templates, noscript and encodings. (by [@alexander-akait](https://github.com/alexander-akait) in [#23349](https://github.com/webpack/webpack/pull/23349))

- Keep every emitted file when assets are renamed or inlined. (by [@alexander-akait](https://github.com/alexander-akait) in [#23338](https://github.com/webpack/webpack/pull/23338))

- Keep CSS, HTML and XML beautify output the same when printed again. (by [@alexander-akait](https://github.com/alexander-akait) in [#23302](https://github.com/webpack/webpack/pull/23302))

- Minify HTML and CSS on the first pass to what a second pass would print: shorter attribute newlines, `&` and escape terminators, sorted rebuilt tags, joined `<style>` runs and settled `<html>` and `<body>` tags. (by [@alexander-akait](https://github.com/alexander-akait) in [#23147](https://github.com/webpack/webpack/pull/23147))

- Fix `ManifestPlugin` crashing when `output.hashDigestLength` is greater than 32. (by [@alexander-akait](https://github.com/alexander-akait) in [#23086](https://github.com/webpack/webpack/pull/23086))

- Minify CSS on the first pass to what a second pass would print: drop a declaration an empty or repeated nested rule stood beside, a lowered `-moz-` copy a twin covers, and the sides a box color fallback implies. (by [@alexander-akait](https://github.com/alexander-akait) in [#23167](https://github.com/webpack/webpack/pull/23167))

- Fix `if` and conditional dead-code elimination picking the wrong branch when the folded test is `NaN`, e.g. `if (0 / 0) { a } else { b }` keeping `a`. (by [@NUAAwqy](https://github.com/NUAAwqy) in [#23104](https://github.com/webpack/webpack/pull/23104))

- Minify CSS on the first pass to what a second pass would print: take back a prefix copy a later twin writes again, close a custom property a lone backslash ended, join or drop nested rules a repeat or an empty prelude left apart, and settle the group rules a join or a gathered layer leaves side by side. (by [@alexander-akait](https://github.com/alexander-akait) in [#23172](https://github.com/webpack/webpack/pull/23172))

- Stop the parser printing errors for BigInt operations that throw at runtime. (by [@alexander-akait](https://github.com/alexander-akait) in [#23113](https://github.com/webpack/webpack/pull/23113))

- Keep a CSS `none` that parts a `background` or `mask` position, which revived it. (by [@dependabot](https://github.com/apps/dependabot) in [#23449](https://github.com/webpack/webpack/pull/23449))

- Keep an `oklch()` relative color reading a near-neutral origin's hue unminified. (by [@dependabot](https://github.com/apps/dependabot) in [#23263](https://github.com/webpack/webpack/pull/23263))

- Track ESM build dependencies faster and drop `es-module-lexer`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23430](https://github.com/webpack/webpack/pull/23430))

- Minify the styles of a stylesheet's SVG `data:` URL and quote it alike per pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#23368](https://github.com/webpack/webpack/pull/23368))

- Keep a parenthesized string opening an arrow body from printing as a directive. (by [@dependabot](https://github.com/apps/dependabot) in [#23265](https://github.com/webpack/webpack/pull/23265))

- Fix CSS, HTML and JavaScript minifier output bugs found by coverage and sweeps. (by [@alexander-akait](https://github.com/alexander-akait) in [#22903](https://github.com/webpack/webpack/pull/22903))

- Update the CSS minifier's browser support data to @mdn/browser-compat-data 8.1.9. (by [@dependabot](https://github.com/apps/dependabot) in [#23266](https://github.com/webpack/webpack/pull/23266))

- Write `new (0, a.b)` as `new a.b`, keep `a ? !1 : (b = 1)` where `!a && (b = 1)` is longer, and end a function with `if (a) return a` for `return a || void 0` when minifying. (by [@aryanraj45](https://github.com/aryanraj45) in [#22955](https://github.com/webpack/webpack/pull/22955))

- Fold conditionals, returns and values further in the one-pass JavaScript minifier. (by [@alexander-akait](https://github.com/alexander-akait) in [#22949](https://github.com/webpack/webpack/pull/22949))

- Drop unread `let` writes from closures created after the declaration. (by [@aryanraj45](https://github.com/aryanraj45) in [#22960](https://github.com/webpack/webpack/pull/22960))

- Minify statements as sequences; fold known `switch`, spread, unary, unset vars. (by [@alexander-akait](https://github.com/alexander-akait) in [#23071](https://github.com/webpack/webpack/pull/23071))

- Drop more unread `#__PURE__` and `#__NO_SIDE_EFFECTS__` calls when minifying. (by [@aryanraj45](https://github.com/aryanraj45) in [#23057](https://github.com/webpack/webpack/pull/23057))

- Inline simple calls and calls of functions returning constants when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#22956](https://github.com/webpack/webpack/pull/22956))

- Speed up HMR rebuilds and shrink the HMR runtime. (by [@alexander-akait](https://github.com/alexander-akait) in [#23000](https://github.com/webpack/webpack/pull/23000))

- Keep generated JavaScript valid around replacements, branches and templates. (by [@alexander-akait](https://github.com/alexander-akait) in [#23308](https://github.com/webpack/webpack/pull/23308))

- Inline one-use calls in literals and fold `let` reads after their declaration. (by [@aryanraj45](https://github.com/aryanraj45) in [#22987](https://github.com/webpack/webpack/pull/22987))

- Merge equal exits and shared assignments in the one-pass JavaScript minifier. (by [@alexander-akait](https://github.com/alexander-akait) in [#22957](https://github.com/webpack/webpack/pull/22957))

- Fix `require.main` in one-module bundles and a hoisted top-level `var exports`. (by [@hai-x](https://github.com/hai-x) in [#21937](https://github.com/webpack/webpack/pull/21937))

- Emit shorter runtime code for chunk loading, CSS, interop and module federation. (by [@alexander-akait](https://github.com/alexander-akait) in [#22921](https://github.com/webpack/webpack/pull/22921))

- Keep every tag of a conditional comment's body when minifying it. (by [@alexander-akait](https://github.com/alexander-akait) in [#22936](https://github.com/webpack/webpack/pull/22936))

- Fix `!!!x` and writes `arguments` reads in the one-pass JavaScript minifier. (by [@alexander-akait](https://github.com/alexander-akait) in [#22958](https://github.com/webpack/webpack/pull/22958))

- Give back as written an event handler the JavaScript minifier prints as nothing. (by [@alexander-akait](https://github.com/alexander-akait) in [#22940](https://github.com/webpack/webpack/pull/22940))

- Inline single-use functions, literals and string joins, and print once, in the one-pass minifier. (by [@alexander-akait](https://github.com/alexander-akait) in [#22969](https://github.com/webpack/webpack/pull/22969))

- Fold the `var` guard TypeScript writes for an enum when minifying. (by [@aryanraj45](https://github.com/aryanraj45) in [#23001](https://github.com/webpack/webpack/pull/23001))

- Drop unused `RegExp`s and split long string arrays in the one-pass minifier. (by [@alexander-akait](https://github.com/alexander-akait) in [#22990](https://github.com/webpack/webpack/pull/22990))

- Compress JavaScript smaller and correctly in one pass, with or without mangling. (by [@alexander-akait](https://github.com/alexander-akait) in [#23014](https://github.com/webpack/webpack/pull/23014))

- Move an assignment into its call past names its new functions redeclare. (by [@aryanraj45](https://github.com/aryanraj45) in [#23013](https://github.com/webpack/webpack/pull/23013))

- Print a number constant where a member reads it when minifying, as terser does. (by [@aryanraj45](https://github.com/aryanraj45) in [#23395](https://github.com/webpack/webpack/pull/23395))

- Fold values into spreads and logical sides; print number members correctly. (by [@aryanraj45](https://github.com/aryanraj45) in [#23441](https://github.com/webpack/webpack/pull/23441))

- Pass the default minifiers as functions so cold builds stay fast. (by [@alexander-akait](https://github.com/alexander-akait) in [#23056](https://github.com/webpack/webpack/pull/23056))

- Speed up externals matching, including the built-in modules of node targets. (by [@alexander-akait](https://github.com/alexander-akait) in [#22933](https://github.com/webpack/webpack/pull/22933))

- Open the `ProfilingPlugin` profiler's session on the inspector it is given. (by [@alexander-akait](https://github.com/alexander-akait) in [#22953](https://github.com/webpack/webpack/pull/22953))

- Speed up the JavaScript minifier, which now reads its tree through the path. (by [@alexander-akait](https://github.com/alexander-akait) in [#23225](https://github.com/webpack/webpack/pull/23225))

- Keep a strict ES module importer's interop for lazily compiled modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#23049](https://github.com/webpack/webpack/pull/23049))

- Write into the JavaScript syntax tree faster and hold less memory in it. (by [@alexander-akait](https://github.com/alexander-akait) in [#23233](https://github.com/webpack/webpack/pull/23233))

- Walk JavaScript modules on the syntax tree, holding less memory while parsing. (by [@alexander-akait](https://github.com/alexander-akait) in [#23251](https://github.com/webpack/webpack/pull/23251))

- Speed up CSS, HTML, XML and JavaScript parsing, printing and minifying, and allocate less while parsing. (by [@alexander-akait](https://github.com/alexander-akait) in [#23310](https://github.com/webpack/webpack/pull/23310))

- Map JavaScript offsets to lines and columns faster, holding less memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#23293](https://github.com/webpack/webpack/pull/23293))

- Build ESTree objects only with `toEstreeObject` and `fromEstreeObject`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23345](https://github.com/webpack/webpack/pull/23345))

- Stop `cacheUnaffected` rebuilds from reusing or keeping stale chunk graphs. (by [@alexander-akait](https://github.com/alexander-akait) in [#23320](https://github.com/webpack/webpack/pull/23320))

- Speed up the JavaScript parser walk and scope analysis, and hold less memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#23335](https://github.com/webpack/webpack/pull/23335))

- Fix the types of `replaceDuplicates`' comparator and the terminal color functions. (by [@alexander-akait](https://github.com/alexander-akait) in [#23047](https://github.com/webpack/webpack/pull/23047))

- Type memo cache callbacks by the cache keys they are given. (by [@alexander-akait](https://github.com/alexander-akait) in [#23054](https://github.com/webpack/webpack/pull/23054))

- Type the serializer contexts and the minifiers' input source maps. (by [@alexander-akait](https://github.com/alexander-akait) in [#23059](https://github.com/webpack/webpack/pull/23059))

- Skip a loader that `resolveLoader.alias` maps to `false` instead of crashing. (by [@alexander-akait](https://github.com/alexander-akait) in [#23066](https://github.com/webpack/webpack/pull/23066))

- Invalidate module memo caches on dependency misses or runtime activity changes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23069](https://github.com/webpack/webpack/pull/23069))

- Stop an `id="importScripts"` element from changing the automatic public path. (by [@avivkeller](https://github.com/avivkeller) in [`c08d56f`](https://github.com/webpack/webpack/commit/c08d56f09451f0ca351081581f012556602d6158))

- Start the bundle even when a page element has the chunk loading global as `id`. (by [@avivkeller](https://github.com/avivkeller) in [`bc8c2be`](https://github.com/webpack/webpack/commit/bc8c2be2d3c5d01c972fb38f1aed876b45cacdf9))

- Stop the HTML minifier and generator from turning escaped text into markup. (by [@alexander-akait](https://github.com/alexander-akait) in [#23148](https://github.com/webpack/webpack/pull/23148))

- Listen on `localhost` and ignore unknown keys in the lazy compilation backend. (by [@alexander-akait](https://github.com/alexander-akait) in [#23411](https://github.com/webpack/webpack/pull/23411))

- Load a script external even when a page element has its global name. (by [@avivkeller](https://github.com/avivkeller) in [`f6366b0`](https://github.com/webpack/webpack/commit/f6366b0bc2afbf1f5494f33e81f2bd0588b802cc))

- Fix generated code around semicolons, await, replacements and file names. (by [@alexander-akait](https://github.com/alexander-akait) in [#23149](https://github.com/webpack/webpack/pull/23149))

- Keep ESM namespace keys sorted when mixing const and getter exports. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#23186](https://github.com/webpack/webpack/pull/23186))

- Detect the public path, script externals and Trusted Types more reliably. (by [@alexander-akait](https://github.com/alexander-akait) in [#23145](https://github.com/webpack/webpack/pull/23145))

- Omit names ambiguous in a nested or cyclic `export *` from namespace objects. (by [@alexander-akait](https://github.com/alexander-akait) in [#23331](https://github.com/webpack/webpack/pull/23331))

- Let plugins type their build info, stats fields, code generation data and tags. (by [@alexander-akait](https://github.com/alexander-akait) in [#22999](https://github.com/webpack/webpack/pull/22999))

- Type memo cache entries by key and fix published type signatures. (by [@alexander-akait](https://github.com/alexander-akait) in [#23016](https://github.com/webpack/webpack/pull/23016))

- Call back with the cached value on a hit in both cache facade `provide` methods. (by [@alexander-akait](https://github.com/alexander-akait) in [#23032](https://github.com/webpack/webpack/pull/23032))

- Require `minimizer-webpack-plugin` 5.14 for exact source map columns. (by [@alexander-akait](https://github.com/alexander-akait) in [#23022](https://github.com/webpack/webpack/pull/23022))

- Keep comments in returns, empty classes, CSS signs; fix mangling, `typeof()`, CSS `*&`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23037](https://github.com/webpack/webpack/pull/23037))

- Print shorter minified JavaScript in more of the cases terser shortens. (by [@alexander-akait](https://github.com/alexander-akait) in [#23058](https://github.com/webpack/webpack/pull/23058))

- Fix minified output around `eval`, `with`, early calls and moved functions. (by [@alexander-akait](https://github.com/alexander-akait) in [#23070](https://github.com/webpack/webpack/pull/23070))

- Drop unread trailing arguments and write compound assignments when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#23075](https://github.com/webpack/webpack/pull/23075))

- Type more cache serializers by position instead of with `any`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23072](https://github.com/webpack/webpack/pull/23072))

- Minify more `switch`es, `console` chains, labels, global `delete`s and `-0`. (by [@aryanraj45](https://github.com/aryanraj45) in [#23130](https://github.com/webpack/webpack/pull/23130))

- Drop unused labels and loops that only `break`, and fold `typeof undefined`. (by [@aryanraj45](https://github.com/aryanraj45) in [#23131](https://github.com/webpack/webpack/pull/23131))

- Replace TypeScript error suppressions with real types. (by [@alexander-akait](https://github.com/alexander-akait) in [#23078](https://github.com/webpack/webpack/pull/23078))

- Minify unread catch bindings, bare blocks, `a?a:b` and one-case `switch`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23087](https://github.com/webpack/webpack/pull/23087))

- Minify more conditionals, loop exits, dead code and unread values in one pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#23099](https://github.com/webpack/webpack/pull/23099))

- Accept `fs` typed by `@types/node` 26 in the input file system types. (by [@alexander-akait](https://github.com/alexander-akait) in [#23100](https://github.com/webpack/webpack/pull/23100))

- Evaluate built-in calls on constants when minifying JavaScript. (by [@alexander-akait](https://github.com/alexander-akait) in [#23110](https://github.com/webpack/webpack/pull/23110))

- Type rule effect values and let `Profiler` run without an inspector. (by [@alexander-akait](https://github.com/alexander-akait) in [#23102](https://github.com/webpack/webpack/pull/23102))

- Type serializer contexts, lazy values and internal helpers without `any`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23111](https://github.com/webpack/webpack/pull/23111))

- Drop pure built-in calls and keep `0` tests boolean when minifying JavaScript. (by [@alexander-akait](https://github.com/alexander-akait) in [#23116](https://github.com/webpack/webpack/pull/23116))

- Type the CSS hot update manifest, profiler traces and stats hooks without `any`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23115](https://github.com/webpack/webpack/pull/23115))

- Fix four CSS minifier outputs that changed what a stylesheet says. (by [@alexander-akait](https://github.com/alexander-akait) in [#23121](https://github.com/webpack/webpack/pull/23121))

- Fold arrays, BigInt literals and empty strings added to strings when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#23128](https://github.com/webpack/webpack/pull/23128))

- Write a prefixed CSS rule's nested rules and scheme toggles under each copy. (by [@alexander-akait](https://github.com/alexander-akait) in [#23129](https://github.com/webpack/webpack/pull/23129))

- Fold conversions, and assume built-ins of the ecma the minifier writes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23133](https://github.com/webpack/webpack/pull/23133))

- Drop more unread and dead code, and print shorter conditions when minifying. (by [@alexander-akait](https://github.com/alexander-akait) in [#23142](https://github.com/webpack/webpack/pull/23142))

- Keep remote URLs in HTML as written instead of replacing them with `data:,`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23168](https://github.com/webpack/webpack/pull/23168))

- Type `output.html.manifest` objects and the `resolve.unsafeCache` map. (by [@alexander-akait](https://github.com/alexander-akait) in [#23146](https://github.com/webpack/webpack/pull/23146))

- Minify JavaScript built-in calls and comparisons to shorter equivalent forms. (by [@alexander-akait](https://github.com/alexander-akait) in [#23137](https://github.com/webpack/webpack/pull/23137))

- Report no result from `runWithDependencies` instead of nested empty arrays. (by [@alexander-akait](https://github.com/alexander-akait) in [#23150](https://github.com/webpack/webpack/pull/23150))

- Declare the `binary` field on `NormalModule` generator options. (by [@alexander-akait](https://github.com/alexander-akait) in [#23157](https://github.com/webpack/webpack/pull/23157))

- Handle bad package.json values and deep JSON, and keep builds fast on odd input. (by [@alexander-akait](https://github.com/alexander-akait) in [#23151](https://github.com/webpack/webpack/pull/23151))

- Minify JavaScript dead branches, conditions, NaN, string indexes, holes and braces shorter. (by [@alexander-akait](https://github.com/alexander-akait) in [#23152](https://github.com/webpack/webpack/pull/23152))

- Keep names in generated comments and URLs from being read as code or loaders. (by [@alexander-akait](https://github.com/alexander-akait) in [#23153](https://github.com/webpack/webpack/pull/23153))

- `futureDefaults` skips assets outside `output.path`; copies map `#` to `_`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23158](https://github.com/webpack/webpack/pull/23158))

- Read the `binary` generator option for asset modules only. (by [@alexander-akait](https://github.com/alexander-akait) in [#23159](https://github.com/webpack/webpack/pull/23159))

- Fold spread reads, `new` callees, tail calls, `undefined` in arithmetic and string reads past the end, and inline more unread calls, when minifying JavaScript. (by [@alexander-akait](https://github.com/alexander-akait) in [#23178](https://github.com/webpack/webpack/pull/23178))

- Follow namespace re-export chains to the end, so builds match on every run. (by [@alexander-akait](https://github.com/alexander-akait) in [#23161](https://github.com/webpack/webpack/pull/23161))

- Merge the calls and tests of `if` branches when minifying JavaScript. (by [@aryanraj45](https://github.com/aryanraj45) in [#23202](https://github.com/webpack/webpack/pull/23202))

- Keep scripts decoded as UTF-8, and run inline loaders in HTML URLs again. (by [@alexander-akait](https://github.com/alexander-akait) in [#23170](https://github.com/webpack/webpack/pull/23170))

- The XML minifier now minifies a `<style>` sheet that a dropped comment splits on the first pass, and reports each node an internal-subset entity expands to at its own reference. (by [@alexander-akait](https://github.com/alexander-akait) in [#23177](https://github.com/webpack/webpack/pull/23177))

- Keep minified and built HTML and CSS reading as their source: attributes, script and style bodies, escapes, `url()` strings, `@charset` and values left open at the end of the input are kept, and a file imported `with { type: "css" }` is parsed as CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#23180](https://github.com/webpack/webpack/pull/23180))

- Preserve `-0`, `undefined` and `NaN` when inlining exported constants. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#23185](https://github.com/webpack/webpack/pull/23185))

- Print JavaScript minified in one pass as a second pass would reprint it. (by [@alexander-akait](https://github.com/alexander-akait) in [#23201](https://github.com/webpack/webpack/pull/23201))

- Update `watchpack` so an invalid `sideEffects` glob no longer fails the build. (by [@alexander-akait](https://github.com/alexander-akait) in [#23192](https://github.com/webpack/webpack/pull/23192))

- Escape names and keys in generated code and output, and bound dotenv expansion. (by [@alexander-akait](https://github.com/alexander-akait) in [#23200](https://github.com/webpack/webpack/pull/23200))

- Drop `frame`, `basefont`, `bgsound` end tags; keep `</html>` after a frameset. (by [@alexander-akait](https://github.com/alexander-akait) in [#23207](https://github.com/webpack/webpack/pull/23207))

- Fold more string and `>>>` operands when minifying JavaScript. (by [@aryanraj45](https://github.com/aryanraj45) in [#23227](https://github.com/webpack/webpack/pull/23227))

- Report an unknown regexp property name to `parseError` instead of throwing. (by [@alexander-akait](https://github.com/alexander-akait) in [#23217](https://github.com/webpack/webpack/pull/23217))

- Deprecate requiring cached classes by request; use `registerLoader()` instead. (by [@alexander-akait](https://github.com/alexander-akait) in [#23208](https://github.com/webpack/webpack/pull/23208))

- Escape `%` in chunk URLs so a chunk file whose name holds `%` loads. (by [@alexander-akait](https://github.com/alexander-akait) in [#23211](https://github.com/webpack/webpack/pull/23211))

- Delete only pack files in cache cleanup and store packs restored in part. (by [@alexander-akait](https://github.com/alexander-akait) in [#23216](https://github.com/webpack/webpack/pull/23216))

- Keep output.clean inside output.path, off dot-files and out of the project. (by [@alexander-akait](https://github.com/alexander-akait) in [#23219](https://github.com/webpack/webpack/pull/23219))

- Speed up reads through the CSS and HTML syntax path. (by [@alexander-akait](https://github.com/alexander-akait) in [#23226](https://github.com/webpack/webpack/pull/23226))

- Allow `module.generator.asset` options with `asset/inline` and `asset/resource`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23286](https://github.com/webpack/webpack/pull/23286))

- Resolve imported CSS `@value` URLs where defined and update importers on change. (by [@alexander-akait](https://github.com/alexander-akait) in [#23240](https://github.com/webpack/webpack/pull/23240))

- Keep marker-like text as data and preserve URLs written into HTML attributes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23232](https://github.com/webpack/webpack/pull/23232))

- Drop `nomodule` scripts with module syntax from pages built with `output.module`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23288](https://github.com/webpack/webpack/pull/23288))

- Speed up the JavaScript minifier's scope analysis by reading through the path. (by [@alexander-akait](https://github.com/alexander-akait) in [#23231](https://github.com/webpack/webpack/pull/23231))

- Quote non-finite numbers in `compileBooleanMatcher` so "NaN" evaluates as expected. (by [@Pcmhacker-piro](https://github.com/Pcmhacker-piro) in [#23254](https://github.com/webpack/webpack/pull/23254))

- Drop `new` before `RegExp` on a binary pattern; add `compress.pristineGlobals`. (by [@aryanraj45](https://github.com/aryanraj45) in [#23244](https://github.com/webpack/webpack/pull/23244))

- Fold a template substitution reading the global `undefined` into its name. (by [@aryanraj45](https://github.com/aryanraj45) in [#23244](https://github.com/webpack/webpack/pull/23244))

- Analyze concatenated modules' scopes while parsing, without ESTree. (by [@alexander-akait](https://github.com/alexander-akait) in [#23235](https://github.com/webpack/webpack/pull/23235))

- Fix `HttpUriPlugin` `allowedUris` handling of global regexps and URLs with credentials. (by [@alexander-akait](https://github.com/alexander-akait) in [#23269](https://github.com/webpack/webpack/pull/23269))

- Fix `IgnorePlugin` skipping every other match of a global regexp. (by [@alexander-akait](https://github.com/alexander-akait) in [#23268](https://github.com/webpack/webpack/pull/23268))

- Drop a `++` or `--` of an unread name holding a primitive when minifying JavaScript. (by [@aryanraj45](https://github.com/aryanraj45) in [#23262](https://github.com/webpack/webpack/pull/23262))

- Call `evaluateDefinedIdentifier` taps with the defined identifier's name. (by [@alexander-akait](https://github.com/alexander-akait) in [#23273](https://github.com/webpack/webpack/pull/23273))

- Read the initializer of a sloppy `for (var a = b in c)` in scope analysis. (by [@alexander-akait](https://github.com/alexander-akait) in [#23287](https://github.com/webpack/webpack/pull/23287))

- Mark the syntax APIs and the parser's path taps as experimental. (by [@alexander-akait](https://github.com/alexander-akait) in [#23298](https://github.com/webpack/webpack/pull/23298))

- Add `lookup` to the syntax print context; `get` now always returns a string. (by [@alexander-akait](https://github.com/alexander-akait) in [#23304](https://github.com/webpack/webpack/pull/23304))

- Fix deep empty HTML, `[x]&` CSS, unbound calls and spaced template joins. (by [@alexander-akait](https://github.com/alexander-akait) in [#23325](https://github.com/webpack/webpack/pull/23325))

- Type hook interceptor `call` and `loop` arguments by updating tapable to 2.3.4. (by [@alexander-akait](https://github.com/alexander-akait) in [#23319](https://github.com/webpack/webpack/pull/23319))

- Minify long CSS values faster and print a reduced call used as a template tag correctly. (by [@alexander-akait](https://github.com/alexander-akait) in [#23351](https://github.com/webpack/webpack/pull/23351))

- Minify repeated CSS faster and print a folded template tag in one pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#23359](https://github.com/webpack/webpack/pull/23359))

- Write SVG path data relative where every engine reads the same points. (by [@alexander-akait](https://github.com/alexander-akait) in [#23348](https://github.com/webpack/webpack/pull/23348))

- Type code generation data by its declared keys, without an `any` fallback. (by [@alexander-akait](https://github.com/alexander-akait) in [#23350](https://github.com/webpack/webpack/pull/23350))

- Scope the fragment of an HTML link to the page's own file with its CSS modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#23354](https://github.com/webpack/webpack/pull/23354))

- Type render manifest filename templates and `amd` options without `any`. (by [@alexander-akait](https://github.com/alexander-akait) in [#23352](https://github.com/webpack/webpack/pull/23352))

- Minify a script `charset` and template tags in one pass, `@layer` runs faster. (by [@alexander-akait](https://github.com/alexander-akait) in [#23371](https://github.com/webpack/webpack/pull/23371))

- Keep chunk loading, runtimes and worker entries correct in edge cases. (by [@alexander-akait](https://github.com/alexander-akait) in [#23365](https://github.com/webpack/webpack/pull/23365))

- Keep an emptied SVG `<style>` and moved group values stable on a second minify. (by [@alexander-akait](https://github.com/alexander-akait) in [#23361](https://github.com/webpack/webpack/pull/23361))

- Type parser and generator factory options by their module types. (by [@alexander-akait](https://github.com/alexander-akait) in [#23367](https://github.com/webpack/webpack/pull/23367))

- Keep an HTML page's injected tags, CSP and text imports where they apply. (by [@alexander-akait](https://github.com/alexander-akait) in [#23364](https://github.com/webpack/webpack/pull/23364))

- Keep exports and keys named like Object.prototype members as own properties. (by [@alexander-akait](https://github.com/alexander-akait) in [#23366](https://github.com/webpack/webpack/pull/23366))

- Bound build-time folding and globs, and fix crashes in errors, stats and wasm. (by [@alexander-akait](https://github.com/alexander-akait) in [#23373](https://github.com/webpack/webpack/pull/23373))

- Minify nested `@layer` runs in linear time and print more JS and HTML in one pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#23377](https://github.com/webpack/webpack/pull/23377))

- Warn instead of failing on magic comment values that evaluate to a symbol. (by [@alexander-akait](https://github.com/alexander-akait) in [#23375](https://github.com/webpack/webpack/pull/23375))

- Keep module evaluation order and side effects when concatenating modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#23379](https://github.com/webpack/webpack/pull/23379))

- Remove unused experimental exports from the CSS, HTML and JavaScript syntax APIs. (by [@alexander-akait](https://github.com/alexander-akait) in [#23384](https://github.com/webpack/webpack/pull/23384))

- Type SyntaxTree node writers by the node type they write. (by [@alexander-akait](https://github.com/alexander-akait) in [#23385](https://github.com/webpack/webpack/pull/23385))

- Preserve CSS import layers and media syntax, and keep urls out of externals. (by [@alexander-akait](https://github.com/alexander-akait) in [#23387](https://github.com/webpack/webpack/pull/23387))

- Type a syntax processor's visitor state as undefined unless it states one. (by [@alexander-akait](https://github.com/alexander-akait) in [#23392](https://github.com/webpack/webpack/pull/23392))

- Keep legal comments (`<!--!`, `@license`, `@preserve`) when minifying XML. (by [@alexander-akait](https://github.com/alexander-akait) in [#23394](https://github.com/webpack/webpack/pull/23394))

- Start a relative chunk url with ./ when its name reads like a url scheme. (by [@alexander-akait](https://github.com/alexander-akait) in [#23396](https://github.com/webpack/webpack/pull/23396))

- Fold more JavaScript minify cases in one pass. (by [@alexander-akait](https://github.com/alexander-akait) in [#23416](https://github.com/webpack/webpack/pull/23416))

- Keep context requests and copy globs to what the config names. (by [@alexander-akait](https://github.com/alexander-akait) in [#23405](https://github.com/webpack/webpack/pull/23405))

- Print shorter minified JavaScript in one pass in more cases terser shortens. (by [@alexander-akait](https://github.com/alexander-akait) in [#23459](https://github.com/webpack/webpack/pull/23459))

- Keep typed JSON imports apart, and let HMR accept and decline take attributes. (by [@alexander-akait](https://github.com/alexander-akait) in [#23436](https://github.com/webpack/webpack/pull/23436))

- Keep a comma expression request and `<!--` operators read by a custom parse. (by [@alexander-akait](https://github.com/alexander-akait) in [#23460](https://github.com/webpack/webpack/pull/23460))

- Finish a later run of a compiler that has ProfilingPlugin instead of hanging. (by [@alexander-akait](https://github.com/alexander-akait) in [#23465](https://github.com/webpack/webpack/pull/23465))

- Keep an HTML page in another encoding than UTF-8 in its own encoding. (by [@alexander-akait](https://github.com/alexander-akait) in [#23466](https://github.com/webpack/webpack/pull/23466))

- Name a nested anonymous `@import` layer, and follow the output hash options. (by [@alexander-akait](https://github.com/alexander-akait) in [#23478](https://github.com/webpack/webpack/pull/23478))

- Speed up JavaScript minification by keeping the syntax walk's state on one object. (by [@alexander-akait](https://github.com/alexander-akait) in [#23421](https://github.com/webpack/webpack/pull/23421))

- Type a DefinePlugin function value as a function or class. (by [@alexander-akait](https://github.com/alexander-akait) in [#23446](https://github.com/webpack/webpack/pull/23446))

- Escape line terminators in `compileBooleanMatcher` regular expressions. (by [@Pcmhacker-piro](https://github.com/Pcmhacker-piro) in [#23340](https://github.com/webpack/webpack/pull/23340))

- Load externals, context module, `import.meta.glob`, `import defer` and stats code only when a build uses it, so small builds start faster. (by [@alexander-akait](https://github.com/alexander-akait) in [#23408](https://github.com/webpack/webpack/pull/23408))

## 5.112.2

### Patch Changes

- Reduce repeated scans when concatenating imported modules. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#22865](https://github.com/webpack/webpack/pull/22865))

- Avoid allocating CSS module sets for single-group chunks. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#22866](https://github.com/webpack/webpack/pull/22866))

- Return the value of every module type loaded with `importModule()`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22869](https://github.com/webpack/webpack/pull/22869))

## 5.112.1

### Patch Changes

- Rebuild a lazy barrel in watch when what it defers changes, and keep the imports and re-exports it still runs. (by [@aryanraj45](https://github.com/aryanraj45) in [#22699](https://github.com/webpack/webpack/pull/22699))

- Rebuild under `cacheUnaffected` a module whose re-export target goes or returns. (by [@aryanraj45](https://github.com/aryanraj45) in [#22749](https://github.com/webpack/webpack/pull/22749))

- Fix "Self-reference dependency has unused export name" for CommonJS namespace re-exports. (by [@alexander-akait](https://github.com/alexander-akait) in [#22791](https://github.com/webpack/webpack/pull/22791))

- Fix `exportType: "style"` CSS modules throwing outside the runtime chunk. (by [@lazerg](https://github.com/lazerg) in [#22833](https://github.com/webpack/webpack/pull/22833))

- Fix crash when a CSS module with `exportType: "style"` imports an ignored stylesheet. (by [@codeXsidd](https://github.com/codeXsidd) in [#22846](https://github.com/webpack/webpack/pull/22846))

- Keep empty process environment variables that `.env` files don't define in `DotenvPlugin`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22794](https://github.com/webpack/webpack/pull/22794))

- Rehash an ESM entry chunk when a chunk it imports by file name changes. (by [@alexander-akait](https://github.com/alexander-akait) in [#22804](https://github.com/webpack/webpack/pull/22804))

- Handle a NUL inside an HTML CDATA section the way the parsing spec does. (by [@dependabot](https://github.com/apps/dependabot) in [#22811](https://github.com/webpack/webpack/pull/22811))

- Keep module exports live across chunks, runtimes, HMR and eval, sparing globals. (by [@alexander-akait](https://github.com/alexander-akait) in [#22733](https://github.com/webpack/webpack/pull/22733))

- Await asynchronous modules that `ProvidePlugin` injects into ES modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#22728](https://github.com/webpack/webpack/pull/22728))

- Keep a resolve that ends after the compiler closed from throwing. (by [@alexander-akait](https://github.com/alexander-akait) in [#22795](https://github.com/webpack/webpack/pull/22795))

- Preserve string names passed to SharedWorker constructors. (by [@bjohansebas](https://github.com/bjohansebas) in [#22770](https://github.com/webpack/webpack/pull/22770))

- Preserve string contents when extracting source map comments. (by [@bjohansebas](https://github.com/bjohansebas) in [#22768](https://github.com/webpack/webpack/pull/22768))

- Scope strict-mode, async and generator block function declarations to their block. (by [@alexander-akait](https://github.com/alexander-akait) in [#22800](https://github.com/webpack/webpack/pull/22800))

- Preserve raw dotenv values when reusing cached environment files. (by [@Eshiv-Pandey](https://github.com/Eshiv-Pandey) in [#22787](https://github.com/webpack/webpack/pull/22787))

- Preserve assigned or patched built-ins, conversions and pattern targets. (by [@aryanraj45](https://github.com/aryanraj45) in [#22761](https://github.com/webpack/webpack/pull/22761))

- Keep globals a `globalThis` write replaces, and `slice` on a patched array. (by [@alexander-akait](https://github.com/alexander-akait) in [#22862](https://github.com/webpack/webpack/pull/22862))

- Skip HTML script tags for shared chunks that emit no JavaScript. (by [@bjohansebas](https://github.com/bjohansebas) in [#22779](https://github.com/webpack/webpack/pull/22779))

- Keep the digits Firefox lays out a minified CSS percentage with. (by [@alexander-akait](https://github.com/alexander-akait) in [#22718](https://github.com/webpack/webpack/pull/22718))

- Reject a second `srcset` descriptor after a `0x` density descriptor. (by [@alexander-akait](https://github.com/alexander-akait) in [#22741](https://github.com/webpack/webpack/pull/22741))

- Minify JavaScript faster, folding string methods on constants and `x -= 1`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22823](https://github.com/webpack/webpack/pull/22823))

- Shorten minified JavaScript, and keep it running like its source. (by [@alexander-akait](https://github.com/alexander-akait) in [#22717](https://github.com/webpack/webpack/pull/22717))

- Drop more unused functions, arguments, calls, global reads and variable copies when minifying JavaScript. (by [@alexander-akait](https://github.com/alexander-akait) in [#22789](https://github.com/webpack/webpack/pull/22789))

- Minify JavaScript smaller where swc does, and fold a function's `length` right. (by [@alexander-akait](https://github.com/alexander-akait) in [#22826](https://github.com/webpack/webpack/pull/22826))

- Reduce JavaScript output size where oxc or swc produce smaller output. (by [@alexander-akait](https://github.com/alexander-akait) in [#22829](https://github.com/webpack/webpack/pull/22829))

- Update watchpack to 2.6.3 and rebuild on a `node_modules` created mid-build. (by [@alexander-akait](https://github.com/alexander-akait) in [#22743](https://github.com/webpack/webpack/pull/22743))

- Support `concatenateModules` with `cacheUnaffected`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22746](https://github.com/webpack/webpack/pull/22746))

- Update schema-utils to 4.8.1. (by [@alexander-akait](https://github.com/alexander-akait) in [#22774](https://github.com/webpack/webpack/pull/22774))

- Keep CSS fallbacks, vendor overrides, `oklch()` hues and HTML elements. (by [@alexander-akait](https://github.com/alexander-akait) in [#22753](https://github.com/webpack/webpack/pull/22753))

- Validate `CleanPlugin` and `DotenvPlugin` options with a precompiled check, so valid options no longer compile their schema at startup. (by [@alexander-akait](https://github.com/alexander-akait) in [#22758](https://github.com/webpack/webpack/pull/22758))

- Speed up startup and CSS minification, sharing the compile cache with workers. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#22706](https://github.com/webpack/webpack/pull/22706))

- Use precise, generic types for modules, parsers, generators, stats and loaders. (by [@alexander-akait](https://github.com/alexander-akait) in [#22731](https://github.com/webpack/webpack/pull/22731))

## 5.112.0

### Minor Changes

- Apply `plugins` set on a multi-configuration array to the `MultiCompiler`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22702](https://github.com/webpack/webpack/pull/22702))

- Add `optimization.minimize.css.dropOverriddenDeclarations`, dropping a declaration a later one overrides where no target is named. (by [@alexander-akait](https://github.com/alexander-akait) in [#22175](https://github.com/webpack/webpack/pull/22175))

- Export more plugins under their scope, move eleven loose exports under theirs, deprecate the old, and expose `template.DependencyTemplate`, `module.NullFactory` and `util.makeSerializable`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22261](https://github.com/webpack/webpack/pull/22261))

- Let `util.makeSerializable` take several requests, current one first. (by [@alexander-akait](https://github.com/alexander-akait) in [#22340](https://github.com/webpack/webpack/pull/22340))

- Emit the source map `scopes` field, so a debugger resolves imported ESM bindings by name. (by [@alexander-akait](https://github.com/alexander-akait) in [#21999](https://github.com/webpack/webpack/pull/21999))

- Add `library.entryExports: "all"` to expose the exports of every entry module. (by [@alexander-akait](https://github.com/alexander-akait) in [#22235](https://github.com/webpack/webpack/pull/22235))

- Recognize a required `const` binding assigned to `exports` as a re-export. (by [@hai-x](https://github.com/hai-x) in [#22276](https://github.com/webpack/webpack/pull/22276))

- Accept glob patterns in more path, module and file filter options. (by [@hai-x](https://github.com/hai-x) in [#22422](https://github.com/webpack/webpack/pull/22422))

- Bundle a run of inline `<script>` tags into one chunk the page can inline. (by [@alexander-akait](https://github.com/alexander-akait) in [#22188](https://github.com/webpack/webpack/pull/22188))

- Add `module.parser.javascript.topLevelThis` for classic-script `this` semantics. (by [@alexander-akait](https://github.com/alexander-akait) in [#22193](https://github.com/webpack/webpack/pull/22193))

- Add `module.parser.html.chunkName` and a `webpackChunkName` comment for tags. (by [@alexander-akait](https://github.com/alexander-akait) in [#22200](https://github.com/webpack/webpack/pull/22200))

- Add `include`/`exclude` version and request filters to shared modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#22297](https://github.com/webpack/webpack/pull/22297))

- Keep module side-effect information in ESM output as PURE annotations. (by [@alexander-akait](https://github.com/alexander-akait) in [#21789](https://github.com/webpack/webpack/pull/21789))

- Add `optimization.splitChunks.dedupDepth` to discover chunk intersections. (by [@alexander-akait](https://github.com/alexander-akait) in [#22240](https://github.com/webpack/webpack/pull/22240))

- Add `optimization.minimizeOptions.json`, on by default with `futureDefaults`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22286](https://github.com/webpack/webpack/pull/22286))

- Add `SSRManifestPlugin` and fix server-rendered CSS collection and adoption. (by [@alexander-akait](https://github.com/alexander-akait) in [#21913](https://github.com/webpack/webpack/pull/21913))

- Add an `ignore` hook to `output.copy` and keep unfollowed `from` symlinks. (by [@alexander-akait](https://github.com/alexander-akait) in [#22216](https://github.com/webpack/webpack/pull/22216))

- Add `optimization.minimize.css.convertApproximateColors`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22157](https://github.com/webpack/webpack/pull/22157))

- Add XML parsing and SVG/XML minification with data URLs and attribute sorting. (by [@alexander-akait](https://github.com/alexander-akait) in [#22269](https://github.com/webpack/webpack/pull/22269))

- Extract CSS/HTML license comments like JS and safely shorten CSS gradients. (by [@alexander-akait](https://github.com/alexander-akait) in [#22408](https://github.com/webpack/webpack/pull/22408))

- Resolve an async `DefinePlugin.runtimeValue` over an async `beforeParse` hook. (by [@alexander-akait](https://github.com/alexander-akait) in [#22210](https://github.com/webpack/webpack/pull/22210))

- Add CSS `customMedia`/`customSelectors` minimize options; resolve chained names. (by [@alexander-akait](https://github.com/alexander-akait) in [#22360](https://github.com/webpack/webpack/pull/22360))

- Rename the `Harmony*` names to `ESM*` and deprecate the old spellings. (by [@hai-x](https://github.com/hai-x) in [#22283](https://github.com/webpack/webpack/pull/22283))

- Reduce `css.syntax`/`html.syntax` to `parser`, `printer`, `SourceProcessor` with one node path. (by [@alexander-akait](https://github.com/alexander-akait) in [#22233](https://github.com/webpack/webpack/pull/22233))

- Add a JavaScript `SyntaxTree` read like the CSS one, and `toEstreeObject`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22608](https://github.com/webpack/webpack/pull/22608))

- Fix minified code that threw, and add `pure_conversions` and `pure_heritage`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22473](https://github.com/webpack/webpack/pull/22473))

- Shorten more CSS values and selectors, fold longhands, order declarations and gather layer blocks. (by [@alexander-akait](https://github.com/alexander-akait) in [#22442](https://github.com/webpack/webpack/pull/22442))

- Add `optimization.minimize.css.charset`; `false` drops `@charset` for UTF-8 CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#22632](https://github.com/webpack/webpack/pull/22632))

### Patch Changes

- Join rules a gathered `@layer` leaves adjacent, and an at-rule with a later one (by [@alexander-akait](https://github.com/alexander-akait) in [#22204](https://github.com/webpack/webpack/pull/22204))
  stating the same condition; read what a condition declares.

- Read escaped CSS names and functions as spelled, and minify them unescaped. (by [@alexander-akait](https://github.com/alexander-akait) in [#22262](https://github.com/webpack/webpack/pull/22262))

- Minify JavaScript, CSS and HTML assets whose names carry a `#fragment`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22277](https://github.com/webpack/webpack/pull/22277))

- Require `minimizer-webpack-plugin` 5.12, so inline scripts in HTML minify again. (by [@alexander-akait](https://github.com/alexander-akait) in [#22296](https://github.com/webpack/webpack/pull/22296))

- Minify the attributes of an HTML tag without rewriting the template in it. (by [@alexander-akait](https://github.com/alexander-akait) in [#22166](https://github.com/webpack/webpack/pull/22166))

- Order joined at-rule selector lists and gather a repeated large `@layer` block. (by [@alexander-akait](https://github.com/alexander-akait) in [#22224](https://github.com/webpack/webpack/pull/22224))

- Preserve case-sensitive template identifiers when minifying HTML tag attributes. (by [@bjohansebas](https://github.com/bjohansebas) in [#22177](https://github.com/webpack/webpack/pull/22177))

- Match Acorn's strict directives, Unicode identifiers and expression validation. (by [@bjohansebas](https://github.com/bjohansebas) in [#22185](https://github.com/webpack/webpack/pull/22185))

- Skip concatenating modules when `optimization.providedExports` is disabled. (by [@hai-x](https://github.com/hai-x) in [#22410](https://github.com/webpack/webpack/pull/22410))

- Join rules a nesting lowering or duplicate drop left for a second pass. (by [@aryanraj45](https://github.com/aryanraj45) in [#22268](https://github.com/webpack/webpack/pull/22268))

- Write U+00A0 in a minified HTML attribute as the character, not `&nbsp;`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22208](https://github.com/webpack/webpack/pull/22208))

- Escape a foreign `<script>` or `<style>` body, which is character data. (by [@alexander-akait](https://github.com/alexander-akait) in [#22233](https://github.com/webpack/webpack/pull/22233))

- Name the runtime module whose generation fails while hashing. (by [@alexander-akait](https://github.com/alexander-akait) in [#22203](https://github.com/webpack/webpack/pull/22203))

- Rebuild a module in watch when its missing unused dependencies swap. (by [@alexander-akait](https://github.com/alexander-akait) in [#22693](https://github.com/webpack/webpack/pull/22693))

- Rebuild in watch mode when a file is deleted while a build is running. (by [@alexander-akait](https://github.com/alexander-akait) in [#22650](https://github.com/webpack/webpack/pull/22650))

- Take out the declaration a lowered shorthand writes over, which its source spelling made look like a fallback. (by [@aryanraj45](https://github.com/aryanraj45) in [#22270](https://github.com/webpack/webpack/pull/22270))

- Read a foreign `<script>` or `<style>` body as character data, not as raw text. (by [@alexander-akait](https://github.com/alexander-akait) in [#22258](https://github.com/webpack/webpack/pull/22258))

- Keep an inline `<style>` body as written when rebuilding a page webpack emitted. (by [@alexander-akait](https://github.com/alexander-akait) in [#22265](https://github.com/webpack/webpack/pull/22265))

- Fix minified HTML for `style` spellings, CSS quotes, `<noscript>` and a BOM. (by [@alexander-akait](https://github.com/alexander-akait) in [#22370](https://github.com/webpack/webpack/pull/22370))

- Record a build dependency required through a spread on Bun. (by [@alexander-akait](https://github.com/alexander-akait) in [#22230](https://github.com/webpack/webpack/pull/22230))

- Write a nested selector opening on a combinator against its parent the way the printer writes one. (by [@aryanraj45](https://github.com/aryanraj45) in [#22271](https://github.com/webpack/webpack/pull/22271))

- Fix missing async stylesheets with a shared runtime. (by [@bjohansebas](https://github.com/bjohansebas) in [#22659](https://github.com/webpack/webpack/pull/22659))

- Support deferred imports introduced by hot updates. (by [@bjohansebas](https://github.com/bjohansebas) in [#22668](https://github.com/webpack/webpack/pull/22668))

- Fix trailing commas in `require.resolve()` and `require.resolveWeak()` calls. (by [@bjohansebas](https://github.com/bjohansebas) in [#22658](https://github.com/webpack/webpack/pull/22658))

- Keep regular expressions, functions and plugins distinct in resolver caches. (by [@bjohansebas](https://github.com/bjohansebas) in [#22667](https://github.com/webpack/webpack/pull/22667))

- Order the list a lowered nested selector lands in on what is written, not on what was. (by [@aryanraj45](https://github.com/aryanraj45) in [#22287](https://github.com/webpack/webpack/pull/22287))

- Hoist a vendor-prefixed nested rule for a target that reads no nesting. (by [@aryanraj45](https://github.com/aryanraj45) in [#22308](https://github.com/webpack/webpack/pull/22308))

- Name a hoisted nested rule in the dark-scheme copy it writes. (by [@alexander-akait](https://github.com/alexander-akait) in [#22318](https://github.com/webpack/webpack/pull/22318))

- Minify data: URL payloads in HTML attributes and `new URL`, and web manifests. (by [@alexander-akait](https://github.com/alexander-akait) in [#22300](https://github.com/webpack/webpack/pull/22300))

- fold a fallback's colors over the author's arguments, and print with (by [@aryanraj45](https://github.com/aryanraj45) in [#22314](https://github.com/webpack/webpack/pull/22314))
  `recurseBlocks: false` rather than throwing

- Read a regular expression repeating a capture group name in linear time. (by [@alexander-akait](https://github.com/alexander-akait) in [#22187](https://github.com/webpack/webpack/pull/22187))

- Make lazy barrels defer import declarations and keep no deferral across compilations. (by [@hai-x](https://github.com/hai-x) in [#22359](https://github.com/webpack/webpack/pull/22359))

- Invalidate unaffected caches when connection activity or async status changes. (by [@bjohansebas](https://github.com/bjohansebas) in [#22431](https://github.com/webpack/webpack/pull/22431))

- Order concatenated re-exports deterministically when their source order ties. (by [@alexander-akait](https://github.com/alexander-akait) in [#22697](https://github.com/webpack/webpack/pull/22697))

- Regenerate a module's exports when a require() cycle forms or breaks around it. (by [@aryanraj45](https://github.com/aryanraj45) in [#22644](https://github.com/webpack/webpack/pull/22644))

- Recompute re-exports, code and warnings when a module goes missing or returns. (by [@bjohansebas](https://github.com/bjohansebas) in [#22432](https://github.com/webpack/webpack/pull/22432))

- Preserve loader resolution dependencies across cached rebuilds. (by [@bjohansebas](https://github.com/bjohansebas) in [#22430](https://github.com/webpack/webpack/pull/22430))

- Read unwatched changes afresh and wait for restarted watch compilers to finish. (by [@alexander-akait](https://github.com/alexander-akait) in [#22646](https://github.com/webpack/webpack/pull/22646))

- Parse loader output for `.wasm` as JavaScript when async wasm is auto-enabled. (by [@alexander-akait](https://github.com/alexander-akait) in [#22556](https://github.com/webpack/webpack/pull/22556))

- Remove modules an async chunk inherits from a named parent chunk grown later. (by [@hai-x](https://github.com/hai-x) in [#22555](https://github.com/webpack/webpack/pull/22555))

- Fix JavaScript minifier crashes, altered behavior, lost comments, unparsable output and null source map sources, including parameter aliases, ESTree trees and preserved names, and stop it writing into the caller's parse options. (by [@alexander-akait](https://github.com/alexander-akait) in [#22352](https://github.com/webpack/webpack/pull/22352))

- Preserve the source phase of dynamic WebAssembly import contexts. (by [@bjohansebas](https://github.com/bjohansebas) in [#22604](https://github.com/webpack/webpack/pull/22604))

- Await every async entry before resolving an ESM library import. (by [@bjohansebas](https://github.com/bjohansebas) in [#22617](https://github.com/webpack/webpack/pull/22617))

- Keep unknown `import.meta` properties per module, alike for aliases and direct use. (by [@bjohansebas](https://github.com/bjohansebas) in [#22618](https://github.com/webpack/webpack/pull/22618))

- Return WebAssembly modules directly from eager and weak source imports. (by [@bjohansebas](https://github.com/bjohansebas) in [#22606](https://github.com/webpack/webpack/pull/22606))

- Handle missing ESM hot update manifests in Node.js without failing HMR checks. (by [@bjohansebas](https://github.com/bjohansebas) in [#22613](https://github.com/webpack/webpack/pull/22613))

- Speed up JavaScript parsing: comment lookup, the tokenizer and the grammar. (by [@bjohansebas](https://github.com/bjohansebas) in [#22179](https://github.com/webpack/webpack/pull/22179))

- Name a core module external by its key whichever spelling the code uses. (by [@alexander-akait](https://github.com/alexander-akait) in [#22565](https://github.com/webpack/webpack/pull/22565))

- Prefix and drop 2009 flexbox names, keeping them where a box lays out by them. (by [@alexander-akait](https://github.com/alexander-akait) in [#22320](https://github.com/webpack/webpack/pull/22320))

- Keep `initial` where Gecko or WebKit reads the property's keyword apart. (by [@aryanraj45](https://github.com/aryanraj45) in [#22176](https://github.com/webpack/webpack/pull/22176))

- Fold `calc()` as lightningcss does, keeping it where a bare value is refused. (by [@aryanraj45](https://github.com/aryanraj45) in [#22205](https://github.com/webpack/webpack/pull/22205))

- Keep a `color-mix()` whose hue rests on a gray's conversion residue. (by [@alexander-akait](https://github.com/alexander-akait) in [#22198](https://github.com/webpack/webpack/pull/22198))

- Keep a shorthand's initial keyword where it parts two keywords of another slot. (by [@dependabot](https://github.com/apps/dependabot) in [#22518](https://github.com/webpack/webpack/pull/22518))

- Group `lib/` and `lib/dependencies/` sources into directories. (by [@alexander-akait](https://github.com/alexander-akait) in [#22118](https://github.com/webpack/webpack/pull/22118))

- Treat a browserslist target given at a bare major version (e.g. `safari 10`) as `<major>.0` when a feature's first supported version is a `[major, minor]` pair, so it is no longer reported as unsupported. (by [@Eshiv-Pandey](https://github.com/Eshiv-Pandey) in [#22280](https://github.com/webpack/webpack/pull/22280))

- Keep the last HMR update with `output.clean`; stop rechecking removed files. (by [@alexander-akait](https://github.com/alexander-akait) in [#22339](https://github.com/webpack/webpack/pull/22339))

- Read and print a CSS backslash as the spec does, and a NUL as U+FFFD. (by [@alexander-akait](https://github.com/alexander-akait) in [#22201](https://github.com/webpack/webpack/pull/22201))

- Make minified CSS and HTML stable on a second pass, even for truncated input. (by [@alexander-akait](https://github.com/alexander-akait) in [#22290](https://github.com/webpack/webpack/pull/22290))

- Minify a merged `<style>` run as one sheet, closing each where its input ended. (by [@alexander-akait](https://github.com/alexander-akait) in [#22302](https://github.com/webpack/webpack/pull/22302))

- Minify JavaScript with webpack's printer under `futureDefaults`, `terser` otherwise. (by [@alexander-akait](https://github.com/alexander-akait) in [#22217](https://github.com/webpack/webpack/pull/22217))

- Preserve `wrappedContextRegExp` flags when rebuilding context request matchers. (by [@Eshiv-Pandey](https://github.com/Eshiv-Pandey) in [#22303](https://github.com/webpack/webpack/pull/22303))

- Minify CSS `@supports`, `@import` and `@custom-media` conditions, and exponent numbers. (by [@alexander-akait](https://github.com/alexander-akait) in [#22347](https://github.com/webpack/webpack/pull/22347))

- Fold unitless `hsl()`/`hwb()` channels, and only where the separators are valid. (by [@alexander-akait](https://github.com/alexander-akait) in [#22242](https://github.com/webpack/webpack/pull/22242))

- Split `@value` imports on the `from` keyword, not a substring in the path. (by [@Eshiv-Pandey](https://github.com/Eshiv-Pandey) in [#22306](https://github.com/webpack/webpack/pull/22306))

- Destructure a dotted `DefinePlugin` key whose value is falsy or a runtimeValue. (by [@alexander-akait](https://github.com/alexander-akait) in [#22215](https://github.com/webpack/webpack/pull/22215))

- Make `Stats.hasErrors()` read errors through the `processErrors` hook (via `getErrors()`), matching `hasWarnings()`, so a plugin that filters errors out of the hook is no longer contradicted by `hasErrors()`. (by [@Eshiv-Pandey](https://github.com/Eshiv-Pandey) in [#22281](https://github.com/webpack/webpack/pull/22281))

- Allow wrapping an external concatenated module, now asked of the module itself, and re-exporting a JSON or asset `default` as a namespace object. (by [@hai-x](https://github.com/hai-x) in [#22226](https://github.com/webpack/webpack/pull/22226))

- Match `urlHints` rules written with `and`, `or`, `not` and `glob` conditions; profile hook map taps, such as resolver and parser hooks, in `ProfilingPlugin`; report `import.meta` option errors inside `require.ensure` callbacks, not crash; and replace `any`, `object` and `Function` with precise types in the type definitions. (by [@alexander-akait](https://github.com/alexander-akait) in [#22681](https://github.com/webpack/webpack/pull/22681))

- Reduce CSS and HTML build time and memory allocation. (by [@alexander-akait](https://github.com/alexander-akait) in [#22135](https://github.com/webpack/webpack/pull/22135))

- Reuse free names instead of re-parsing modules for the entry IIFE rename. (by [@hai-x](https://github.com/hai-x) in [#22206](https://github.com/webpack/webpack/pull/22206))

- Release each module's ast once scope-analysed, and encode each export path once. (by [@alexander-akait](https://github.com/alexander-akait) in [#22241](https://github.com/webpack/webpack/pull/22241))

- Export a module library entry's default expression as its own binding, and keep (by [@hai-x](https://github.com/hai-x) in [#22227](https://github.com/webpack/webpack/pull/22227))
  the export helpers where the entry is not inlined.

- Give a wrapped concatenated body the same function header as a module factory. (by [@hai-x](https://github.com/hai-x) in [#22254](https://github.com/webpack/webpack/pull/22254))

- Skip reading every asset when no content hash is named. (by [@alexander-akait](https://github.com/alexander-akait) in [#22256](https://github.com/webpack/webpack/pull/22256))

- Cut graph, cached set, lazy barrel and ESM import memory and allocations. (by [@alexander-akait](https://github.com/alexander-akait) in [#22289](https://github.com/webpack/webpack/pull/22289))

- Stop a module source from being held as both a string and a buffer. (by [@alexander-akait](https://github.com/alexander-akait) in [#22294](https://github.com/webpack/webpack/pull/22294))

- Read the browserslist data and options schema only when a build needs them. (by [@alexander-akait](https://github.com/alexander-akait) in [#22324](https://github.com/webpack/webpack/pull/22324))

- Release the eval devtool's cached module sources after wrapping them. (by [@alexander-akait](https://github.com/alexander-akait) in [#22358](https://github.com/webpack/webpack/pull/22358))

- Release the rendered module sources after emitting the chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#22365](https://github.com/webpack/webpack/pull/22365))

- Cut the peak memory and time of minifying through webpack's printer. (by [@alexander-akait](https://github.com/alexander-akait) in [#22368](https://github.com/webpack/webpack/pull/22368))

- Shrink minified JS: unwrap IIFEs, fold calls, drop dead code, split arrays. (by [@alexander-akait](https://github.com/alexander-akait) in [#22393](https://github.com/webpack/webpack/pull/22393))

- Cut JavaScript minifier time and memory; keep token positions in large inputs. (by [@bjohansebas](https://github.com/bjohansebas) in [#22329](https://github.com/webpack/webpack/pull/22329))

- Keep the `calc()` around a `steps()` count `jump-none` would reject bare. (by [@alexander-akait](https://github.com/alexander-akait) in [#22168](https://github.com/webpack/webpack/pull/22168))

- Split the CSS syntax module into a parser file and a printer file. (by [@alexander-akait](https://github.com/alexander-akait) in [#22222](https://github.com/webpack/webpack/pull/22222))

- Update enhanced-resolve to 5.26.0. (by [@alexander-akait](https://github.com/alexander-akait) in [#22358](https://github.com/webpack/webpack/pull/22358))

- Update watchpack to 2.6.1. (by [@alexander-akait](https://github.com/alexander-akait) in [#22670](https://github.com/webpack/webpack/pull/22670))

- Split the HTML syntax module into a parser file and a printer file. (by [@alexander-akait](https://github.com/alexander-akait) in [#22223](https://github.com/webpack/webpack/pull/22223))

- Rename classes in `lib/` so each says what it does and no two share a name. (by [@alexander-akait](https://github.com/alexander-akait) in [#22361](https://github.com/webpack/webpack/pull/22361))

- Keep the remote fallback index aligned with registered container externals when an `internal ` external precedes a real one. (by [@Eshiv-Pandey](https://github.com/Eshiv-Pandey) in [#22362](https://github.com/webpack/webpack/pull/22362))

- Stop a minified inlined chunk leaving a doubled `;` in its `<script>`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22370](https://github.com/webpack/webpack/pull/22370))

- Stop `mergeDistantRules` mangling rules or reordering `all`, and merge more. (by [@alexander-akait](https://github.com/alexander-akait) in [#22370](https://github.com/webpack/webpack/pull/22370))

- Minify by parsing with webpack's own parser rather than terser's. (by [@alexander-akait](https://github.com/alexander-akait) in [#22397](https://github.com/webpack/webpack/pull/22397))

- Read JavaScript with webpack's parser alone when minifying, refusing early errors. (by [@alexander-akait](https://github.com/alexander-akait) in [#22397](https://github.com/webpack/webpack/pull/22397))

- Parse an `assert(...)` call after an import with no semicolon, and a regular expression after `yield` in a generator method. (by [@alexander-akait](https://github.com/alexander-akait) in [#22406](https://github.com/webpack/webpack/pull/22406))

- Keep the private names a direct `eval` reads when mangling. (by [@aryanraj45](https://github.com/aryanraj45) in [#22412](https://github.com/webpack/webpack/pull/22412))

- Keep a class dropped for its effects where they read a private name it declares. (by [@aryanraj45](https://github.com/aryanraj45) in [#22421](https://github.com/webpack/webpack/pull/22421))

- Parenthesize the right side of a private `in`, a `yield`, `await`, private `in` or optional chain tagging a template, and a `let` or `async` starting a statement or loop head, where the minifier printed code that no longer parsed or read otherwise. (by [@aryanraj45](https://github.com/aryanraj45) in [#22437](https://github.com/webpack/webpack/pull/22437))

- Keep a name a parameter list or catch parameter reads from resolving to what the function body or catch block declares, which the minifier renamed or dropped as unused. (by [@aryanraj45](https://github.com/aryanraj45) in [#22439](https://github.com/webpack/webpack/pull/22439))

- Scope and export a CSS Modules `@value` the same way whether local or imported. (by [@alexander-akait](https://github.com/alexander-akait) in [#22443](https://github.com/webpack/webpack/pull/22443))

- Keep CSS `border: none` and gradient fallbacks for units a target cannot read. (by [@alexander-akait](https://github.com/alexander-akait) in [#22567](https://github.com/webpack/webpack/pull/22567))

- Keep minified CSS safe for older browsers; drop dead fallbacks and overrides. (by [@alexander-akait](https://github.com/alexander-akait) in [#22696](https://github.com/webpack/webpack/pull/22696))

- Keep CSS rules apart from a neighbor whose selector no browser parses. (by [@alexander-akait](https://github.com/alexander-akait) in [#22634](https://github.com/webpack/webpack/pull/22634))

- Keep an `:nth-*()` argument with a space after its sign as written. (by [@alexander-akait](https://github.com/alexander-akait) in [#22700](https://github.com/webpack/webpack/pull/22700))

- Keep minified CSS readable by browsers the compat data does not cover. (by [@alexander-akait](https://github.com/alexander-akait) in [#22701](https://github.com/webpack/webpack/pull/22701))

- Keep a module its chunk still needs after `compilation.rebuildModule()`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22705](https://github.com/webpack/webpack/pull/22705))

- Keep a CSS rule nested under a selector opening on a combinator when lowering. (by [@alexander-akait](https://github.com/alexander-akait) in [#22707](https://github.com/webpack/webpack/pull/22707))

- Use module paths for webpack's built-in minimizers so parallel minification can load them directly in workers instead of serializing their function sources. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#22309](https://github.com/webpack/webpack/pull/22309))

- Keep stats from an earlier build readable after a later build no longer has one of their modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#22695](https://github.com/webpack/webpack/pull/22695))

## 5.111.1

### Patch Changes

- Throw on a write to an imported binding without losing concatenation. (by [@alexander-akait](https://github.com/alexander-akait) in [#22141](https://github.com/webpack/webpack/pull/22141))

- Keep the `</html>` a page was written with, whatever opened the element. (by [@aryanraj45](https://github.com/aryanraj45) in [#22103](https://github.com/webpack/webpack/pull/22103))

- Look an attribute up by what its value decodes to, not how it was spelled. (by [@aryanraj45](https://github.com/aryanraj45) in [#22107](https://github.com/webpack/webpack/pull/22107))

- Minify HTML by what a value says rather than how it was spelled. (by [@alexander-akait](https://github.com/alexander-akait) in [#22154](https://github.com/webpack/webpack/pull/22154))

- Follow HTML template form and frameset rules during tree construction. (by [@dependabot](https://github.com/apps/dependabot) in [#22129](https://github.com/webpack/webpack/pull/22129))

- Keep the whitespace `calc()` needs around `+` and `-` in a custom property. (by [@alexander-akait](https://github.com/alexander-akait) in [#22150](https://github.com/webpack/webpack/pull/22150))

- Keep an attribute's delimiter and spell its value back where quoting is frozen. (by [@alexander-akait](https://github.com/alexander-akait) in [#22119](https://github.com/webpack/webpack/pull/22119))

- Rewrite an attribute value the source spelled with character references. (by [@aryanraj45](https://github.com/aryanraj45) in [#22110](https://github.com/webpack/webpack/pull/22110))

- Unquote an HTML attribute value carrying a vertical tab. (by [@alexander-akait](https://github.com/alexander-akait) in [#22162](https://github.com/webpack/webpack/pull/22162))

- Keep a shadow's spread and canonicalize a merged selector list. (by [@alexander-akait](https://github.com/alexander-akait) in [#22101](https://github.com/webpack/webpack/pull/22101))

- Leave out an implied tag and merge adjacent runs on the first pass. (by [@aryanraj45](https://github.com/aryanraj45) in [#22121](https://github.com/webpack/webpack/pull/22121))

- Minify in one pass what a second pass of the CSS minifier used to find. (by [@alexander-akait](https://github.com/alexander-akait) in [#22106](https://github.com/webpack/webpack/pull/22106))

- Cover the CSS lookup tables no stylesheet in the corpus reaches. (by [@aryanraj45](https://github.com/aryanraj45) in [#22126](https://github.com/webpack/webpack/pull/22126))

- Keep `initial` where an engine reads the property's initial keyword apart. (by [@aryanraj45](https://github.com/aryanraj45) in [#22128](https://github.com/webpack/webpack/pull/22128))

- Join the CSS rules a cut leaves adjacent, and keep a value an escape ate. (by [@alexander-akait](https://github.com/alexander-akait) in [#22108](https://github.com/webpack/webpack/pull/22108))

- Drop the dead CSS a cut leaves, and join more of the blocks that print alike. (by [@alexander-akait](https://github.com/alexander-akait) in [#22111](https://github.com/webpack/webpack/pull/22111))

- Run the printer equivalence suite against Firefox as well as Chrome. (by [@aryanraj45](https://github.com/aryanraj45) in [#22151](https://github.com/webpack/webpack/pull/22151))

- Finish in one CSS pass the joins, drops and collapses left to a second. (by [@alexander-akait](https://github.com/alexander-akait) in [#22117](https://github.com/webpack/webpack/pull/22117))

- Move the context module sources into `lib/context/`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22115](https://github.com/webpack/webpack/pull/22115))

- Declare loader context types in JSDoc instead of hand-written `.d.ts` files. (by [@alexander-akait](https://github.com/alexander-akait) in [#22116](https://github.com/webpack/webpack/pull/22116))

- Emit a failing module's stack relative, and name what a tap failed with. (by [@alexander-akait](https://github.com/alexander-akait) in [#22122](https://github.com/webpack/webpack/pull/22122))

- Finish in one CSS pass the drops, layer gathers and joins left to a second. (by [@alexander-akait](https://github.com/alexander-akait) in [#22120](https://github.com/webpack/webpack/pull/22120))

- Speed up CSS parsing by stepping over dropped selector preludes in bytes. (by [@alexander-akait](https://github.com/alexander-akait) in [#22142](https://github.com/webpack/webpack/pull/22142))

- Record hoisted, module and block declarations while parsing, not by re-walking. (by [@alexander-akait](https://github.com/alexander-akait) in [#22147](https://github.com/webpack/webpack/pull/22147))

- Fold more enumerated attribute values and drop those naming no keyword. (by [@alexander-akait](https://github.com/alexander-akait) in [#22148](https://github.com/webpack/webpack/pull/22148))

- Halve the CSS minifier's browser-version tables by narrowing their element type. (by [@alexander-akait](https://github.com/alexander-akait) in [#22140](https://github.com/webpack/webpack/pull/22140))

- Make each `optimization.minimize.css` switch govern its own rewrite alone. (by [@alexander-akait](https://github.com/alexander-akait) in [#22140](https://github.com/webpack/webpack/pull/22140))

- Join the rules a top-level `@layer` gather leaves meeting at the seam. (by [@alexander-akait](https://github.com/alexander-akait) in [#22140](https://github.com/webpack/webpack/pull/22140))

- Gather a CSS layer past a rule that writes only a different one. (by [@alexander-akait](https://github.com/alexander-akait) in [#22154](https://github.com/webpack/webpack/pull/22154))

- Order HTML attributes by what reaches the output, and read values decoded. (by [@alexander-akait](https://github.com/alexander-akait) in [#22146](https://github.com/webpack/webpack/pull/22146))

- Drop a fallback declaration every `browserslist` target reads past. (by [@alexander-akait](https://github.com/alexander-akait) in [#22158](https://github.com/webpack/webpack/pull/22158))

- Fix module library exports lost under cache or missing behind a re-export. (by [@hai-x](https://github.com/hai-x) in [#22114](https://github.com/webpack/webpack/pull/22114))

## 5.111.0

### Minor Changes

- Enable `output.module` by default with `futureDefaults` on ESM-capable targets. (by [@alexander-akait](https://github.com/alexander-akait) in [#22088](https://github.com/webpack/webpack/pull/22088))

- Remove `experiments.outputModule`, set `output.module` to emit ESM instead. (by [@alexander-akait](https://github.com/alexander-akait) in [#22011](https://github.com/webpack/webpack/pull/22011))

- Add `output.copy` to copy files and directories into the output directory. (by [@alexander-akait](https://github.com/alexander-akait) in [#21938](https://github.com/webpack/webpack/pull/21938))

- Accept a file URL in any spelling Node reads where an absolute path is taken. (by [@alexander-akait](https://github.com/alexander-akait) in [#22012](https://github.com/webpack/webpack/pull/22012))

- Minify inline CSS and JSON via `renderEmbeddedSource`, exporting webpack's own. (by [@alexander-akait](https://github.com/alexander-akait) in [#21993](https://github.com/webpack/webpack/pull/21993))

- Export `cssMinify` and `htmlMinify` on `css.syntax` and `html.syntax`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21953](https://github.com/webpack/webpack/pull/21953))

- Make `processResult` async and let a tap rename the asset it rewrote. (by [@alexander-akait](https://github.com/alexander-akait) in [#21854](https://github.com/webpack/webpack/pull/21854))

- Lower a CSS spelling a target cannot read and write a color fallback before one. (by [@alexander-akait](https://github.com/alexander-akait) in [#21926](https://github.com/webpack/webpack/pull/21926))

- Allow optional filesystem cache build dependencies. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21849](https://github.com/webpack/webpack/pull/21849))

- Add `output.environment.topLevelAwait` and await every async ESM entry. (by [@alexander-akait](https://github.com/alexander-akait) in [#21915](https://github.com/webpack/webpack/pull/21915))

- Add `unusedSymbols` and `pseudoClasses`, and evaluate a CSS color function. (by [@alexander-akait](https://github.com/alexander-akait) in [#21927](https://github.com/webpack/webpack/pull/21927))

- Drop an implied shorthand slot, fold a math function, tighten color conversion. (by [@alexander-akait](https://github.com/alexander-akait) in [#21929](https://github.com/webpack/webpack/pull/21929))

- Add `module.parser.javascript.specNamespaceObject` for spec namespace objects. (by [@alexander-akait](https://github.com/alexander-akait) in [#22049](https://github.com/webpack/webpack/pull/22049))

- Drop what is already said or only a gone engine reads, add `lowerUnsupported`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21931](https://github.com/webpack/webpack/pull/21931))

- Add `normalizeUrlAttributes`, `mergeScripts`, boolean and token switches. (by [@alexander-akait](https://github.com/alexander-akait) in [#21960](https://github.com/webpack/webpack/pull/21960))

- Minify an event handler attribute, and name the production each script body is. (by [@alexander-akait](https://github.com/alexander-akait) in [#21968](https://github.com/webpack/webpack/pull/21968))

- Add source-map, asset, module, bailout, federation hints; group config checks. (by [@alexander-akait](https://github.com/alexander-akait) in [#21961](https://github.com/webpack/webpack/pull/21961))

- Lower CSS nesting, `:dir()` and custom at-rules; gate case folding and escapes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21950](https://github.com/webpack/webpack/pull/21950))

- Add `optimization.minimize.css.mergeDistantRules` to join rules across a gap. (by [@alexander-akait](https://github.com/alexander-akait) in [#21969](https://github.com/webpack/webpack/pull/21969))

### Patch Changes

- Minify an embedded body through the embedded path, dropping three html options. (by [@alexander-akait](https://github.com/alexander-akait) in [#21936](https://github.com/webpack/webpack/pull/21936))

- Take a minified `style` attribute's answer whatever quoting it needs. (by [@alexander-akait](https://github.com/alexander-akait) in [#21936](https://github.com/webpack/webpack/pull/21936))

- Name chunk imports in the chunk loader, not at each import site. (by [@alexander-akait](https://github.com/alexander-akait) in [#22076](https://github.com/webpack/webpack/pull/22076))

- Repair hashed names; under HMR bake hashed url maps and reload moved css names. (by [@alexander-akait](https://github.com/alexander-akait) in [#21916](https://github.com/webpack/webpack/pull/21916))

- Enable `output.module` for `module` and `modern-module` library types. (by [@alexander-akait](https://github.com/alexander-akait) in [#22071](https://github.com/webpack/webpack/pull/22071))

- Name an anonymous `export default class` before its static initializers run. (by [@alexander-akait](https://github.com/alexander-akait) in [#21910](https://github.com/webpack/webpack/pull/21910))

- Throw on a non-optional read past an undefined `DefinePlugin` member. (by [@alexander-akait](https://github.com/alexander-akait) in [#22017](https://github.com/webpack/webpack/pull/22017))

- Reject a fulfilled async cycle member with the cycle's evaluation error. (by [@alexander-akait](https://github.com/alexander-akait) in [#21921](https://github.com/webpack/webpack/pull/21921))

- Escape external requests in generated ESM imports and star reexports. (by [@bjohansebas](https://github.com/bjohansebas) in [#22078](https://github.com/webpack/webpack/pull/22078))

- Fix stack overflows in ESM library star reexport cycles with externals. (by [@bjohansebas](https://github.com/bjohansebas) in [#22080](https://github.com/webpack/webpack/pull/22080))

- Preserve live bindings when reexporting external ESM exports. (by [@bjohansebas](https://github.com/bjohansebas) in [#22082](https://github.com/webpack/webpack/pull/22082))

- Use configured external requests in ESM star reexports; reject property paths. (by [@bjohansebas](https://github.com/bjohansebas) in [#22079](https://github.com/webpack/webpack/pull/22079))

- Preserve import attributes on ESM library star reexports of externals. (by [@bjohansebas](https://github.com/bjohansebas) in [#22081](https://github.com/webpack/webpack/pull/22081))

- Fail the build when a runtime module's code generation throws while hashing. (by [@alexander-akait](https://github.com/alexander-akait) in [#22034](https://github.com/webpack/webpack/pull/22034))

- Settle a css chunk load without a DOM where its stylesheet cannot be read. (by [@alexander-akait](https://github.com/alexander-akait) in [#21970](https://github.com/webpack/webpack/pull/21970))

- Await a deferred import's async dependency that is evaluating-async. (by [@alexander-akait](https://github.com/alexander-akait) in [#21934](https://github.com/webpack/webpack/pull/21934))

- Keep a color the CSS minifier would round where its channels are read back. (by [@alexander-akait](https://github.com/alexander-akait) in [#21923](https://github.com/webpack/webpack/pull/21923))

- Refresh a cached module's `resolveOptions` from the factory, not the pack. (by [@hai-x](https://github.com/hai-x) in [#21945](https://github.com/webpack/webpack/pull/21945))

- Read a `<script type>` decoded, so a reference-spelled type is minified. (by [@alexander-akait](https://github.com/alexander-akait) in [#21933](https://github.com/webpack/webpack/pull/21933))

- Read the extension out of a path-scoped rule's alternation, class or braces. (by [@alexander-akait](https://github.com/alexander-akait) in [#21946](https://github.com/webpack/webpack/pull/21946))

- Keep an HTML attribute name or list token holding a foreign template delimiter. (by [@alexander-akait](https://github.com/alexander-akait) in [#22018](https://github.com/webpack/webpack/pull/22018))

- Answer a name a module does not export from the spec namespace. (by [@alexander-akait](https://github.com/alexander-akait) in [#22092](https://github.com/webpack/webpack/pull/22092))

- Give a deferred namespace the spec's exotic shape when the exports are known. (by [@alexander-akait](https://github.com/alexander-akait) in [#21939](https://github.com/webpack/webpack/pull/21939))

- Give a JSON, text or CommonJS namespace the spec's exotic shape and identity. (by [@alexander-akait](https://github.com/alexander-akait) in [#22087](https://github.com/webpack/webpack/pull/22087))

- Report a missing asset instead of a code generation deadlock. (by [@alexander-akait](https://github.com/alexander-akait) in [#21992](https://github.com/webpack/webpack/pull/21992))

- Keep a concatenated CommonJS reference a separate statement, guarding it once. (by [@alexander-akait](https://github.com/alexander-akait) in [#21962](https://github.com/webpack/webpack/pull/21962))

- Keep CSS module exports for a direct loader `importModule()` call. (by [@alexander-akait](https://github.com/alexander-akait) in [#22047](https://github.com/webpack/webpack/pull/22047))

- Fix `import.meta` and `require.main`, and scope-hoist `import.meta.main`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21973](https://github.com/webpack/webpack/pull/21973))

- Honor `resolve.fileSystem` and say where `module.exprContextCritical` moved. (by [@alexander-akait](https://github.com/alexander-akait) in [#22091](https://github.com/webpack/webpack/pull/22091))

- Release stale compilation data from nested children and idle watch builds. (by [@alexander-akait](https://github.com/alexander-akait) in [#22096](https://github.com/webpack/webpack/pull/22096))

- Resolve a `@value` once and then localize it, wherever it names an identifier. (by [@alexander-akait](https://github.com/alexander-akait) in [#22036](https://github.com/webpack/webpack/pull/22036))

- Release the printed-text store's text when the CSS printer drops it. (by [@alexander-akait](https://github.com/alexander-akait) in [#21958](https://github.com/webpack/webpack/pull/21958))

- Skip a foreign dependency whose `isLazy` is a flag when walking a lazy barrel. (by [@alexander-akait](https://github.com/alexander-akait) in [#21998](https://github.com/webpack/webpack/pull/21998))

- Move diagnostics to `buildInfo.diagnostics`, persisting parse-time bailouts. (by [@hai-x](https://github.com/hai-x) in [#22055](https://github.com/webpack/webpack/pull/22055))

- Invalidate consumer codegen when an inlined export value changes. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#22020](https://github.com/webpack/webpack/pull/22020))

- Rebuild DelegatedModule when DLL manifest metadata changes. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#22028](https://github.com/webpack/webpack/pull/22028))

- Keep a CSS layer's blocks in order where one of them streams. (by [@alexander-akait](https://github.com/alexander-akait) in [#22044](https://github.com/webpack/webpack/pull/22044))

- Refuse inlining const exports across sync cycles with binding reads. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#22085](https://github.com/webpack/webpack/pull/22085))

- Escape a text run ending in `</`, which the tag after it made a comment of. (by [@aryanraj45](https://github.com/aryanraj45) in [#22086](https://github.com/webpack/webpack/pull/22086))

- Skip JS render sentinel scans on chunks without HTML. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21974](https://github.com/webpack/webpack/pull/21974))

- Minify an attribute by what its value says, not by how the source spelled it. (by [@aryanraj45](https://github.com/aryanraj45) in [#22095](https://github.com/webpack/webpack/pull/22095))

- Cut allocation and scanning in the CSS and HTML printers, output unchanged. (by [@alexander-akait](https://github.com/alexander-akait) in [#21997](https://github.com/webpack/webpack/pull/21997))

- Emit less chunk-loading runtime. (by [@alexander-akait](https://github.com/alexander-akait) in [#22094](https://github.com/webpack/webpack/pull/22094))

- Recognize the reflected attributes of `frame`, `frameset`, `marquee` and `dir`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22003](https://github.com/webpack/webpack/pull/22003))

- Drop the `neo-async` dependency in favor of a faster built-in async helper. (by [@alexander-akait](https://github.com/alexander-akait) in [#21959](https://github.com/webpack/webpack/pull/21959))

- Speed up cache serialization by cutting per-object lookups and call frames. (by [@alexander-akait](https://github.com/alexander-akait) in [#21994](https://github.com/webpack/webpack/pull/21994))

- Update dependencies and match the `ReadFileSync` type to Node.js typings. (by [@dependabot](https://github.com/apps/dependabot) in [#21919](https://github.com/webpack/webpack/pull/21919))

- Match acorn on `**` arrows, LS/PS cooking, string export names, `program` reuse. (by [@alexander-akait](https://github.com/alexander-akait) in [#21666](https://github.com/webpack/webpack/pull/21666))

- Parse a regexp literal the running engine cannot build, and keep locations. (by [@alexander-akait](https://github.com/alexander-akait) in [#22009](https://github.com/webpack/webpack/pull/22009))

- Parse without acorn, serialize parse-error locations, trim walker allocations. (by [@alexander-akait](https://github.com/alexander-akait) in [#21667](https://github.com/webpack/webpack/pull/21667))

- Drop the `acorn` dependency in favor of webpack's own JavaScript parser. (by [@alexander-akait](https://github.com/alexander-akait) in [#22042](https://github.com/webpack/webpack/pull/22042))

- Name HTML chunks after their tags' urls, drop the JS copy, type `text/html`. (by [@alexander-akait](https://github.com/alexander-akait) in [#22008](https://github.com/webpack/webpack/pull/22008))

## 5.110.3

### Patch Changes

- Fix `import()` options, circular reexport severity and namespace writes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21867](https://github.com/webpack/webpack/pull/21867))

- Skip ESM interop when require() targets a module outside the concatenation. (by [@hai-x](https://github.com/hai-x) in [#21884](https://github.com/webpack/webpack/pull/21884))

- Fix concatenated `require()` in a `require.ensure` callback or a computed request. (by [@hai-x](https://github.com/hai-x) in [#21907](https://github.com/webpack/webpack/pull/21907))

- Keep `optimization.minimize` a boolean; its options move to `minimizeOptions`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21886](https://github.com/webpack/webpack/pull/21886))

- Fix mangled exports read through require() and a leaked internal reference. (by [@alexander-akait](https://github.com/alexander-akait) in [#21905](https://github.com/webpack/webpack/pull/21905))

- Fix `new` on a default import of a wrapped CommonJS module. (by [@alexander-akait](https://github.com/alexander-akait) in [#21876](https://github.com/webpack/webpack/pull/21876))

- Throw when a deferred namespace of an async module is forced while it evaluates. (by [@alexander-akait](https://github.com/alexander-akait) in [#21871](https://github.com/webpack/webpack/pull/21871))

- Do not report a missing export for a name a side-effect-free barrel defers. (by [@alexander-akait](https://github.com/alexander-akait) in [#21874](https://github.com/webpack/webpack/pull/21874))

- Fix queue, URL scheme, dotenv, HTTP module and persistent cache edge cases. (by [@alexander-akait](https://github.com/alexander-akait) in [#21901](https://github.com/webpack/webpack/pull/21901))

- Evaluate a deferred import's async dependencies where the import sits. (by [@alexander-akait](https://github.com/alexander-akait) in [#21902](https://github.com/webpack/webpack/pull/21902))

- Omit ambiguous `export *` names from the module namespace. (by [@alexander-akait](https://github.com/alexander-akait) in [#21878](https://github.com/webpack/webpack/pull/21878))

## 5.110.2

### Patch Changes

- Fix analyzable ESM baking around cycles, mixed-served wasm and style url maps. (by [@alexander-akait](https://github.com/alexander-akait) in [#21851](https://github.com/webpack/webpack/pull/21851))

- Minify more HTML and CSS shorthands, and cut two costs off printing. (by [@alexander-akait](https://github.com/alexander-akait) in [#21842](https://github.com/webpack/webpack/pull/21842))

- Report a named import that is never read when it names a missing export. (by [@alexander-akait](https://github.com/alexander-akait) in [#21856](https://github.com/webpack/webpack/pull/21856))

- Fix ESM circular reexports, cyclic const TDZ, and defer evaluation order. (by [@alexander-akait](https://github.com/alexander-akait) in [#21852](https://github.com/webpack/webpack/pull/21852))

- Stop `output.html` emitting an unused JS chunk for each generated page. (by [@alexander-akait](https://github.com/alexander-akait) in [#21859](https://github.com/webpack/webpack/pull/21859))

- Stop emitting the CSS chunk loading runtime when every CSS chunk is initial. (by [@alexander-akait](https://github.com/alexander-akait) in [#21862](https://github.com/webpack/webpack/pull/21862))

- Strip a BOM a loader put on a string, and shift a source map that counted it. (by [@alexander-akait](https://github.com/alexander-akait) in [#21857](https://github.com/webpack/webpack/pull/21857))

## 5.110.1

### Patch Changes

- Fix a capture-group-less `snapshot.managedPaths` RegExp; speed up cache writes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21843](https://github.com/webpack/webpack/pull/21843))

- Throw `SyntaxError`, or `WebAssembly.CompileError`, from an unparsable module. (by [@alexander-akait](https://github.com/alexander-akait) in [#21847](https://github.com/webpack/webpack/pull/21847))

- Accept the `optimization.minimize: true` shorthand set by a plugin in `apply()`. (by [@AgentEnder](https://github.com/AgentEnder) in [#21845](https://github.com/webpack/webpack/pull/21845))

## 5.110.0

### Minor Changes

- Wrap concatenated modules in lazy `__webpack_require__.cw` accessors and inline `require()`, keeping a wrapped body's names and side effects intact. (by [@hai-x](https://github.com/hai-x) in [#21519](https://github.com/webpack/webpack/pull/21519))

- Add performance hints reporting what a build costs: duplicate packages and modules, circular dependencies, broad contexts, large modules and chunks, hotspots, `eval`, missing PURE annotations, polyfills, redundant dynamic imports, OS-dependent rules, cache effectiveness, how chunks load, what splitting refused, why an optimization was skipped, and rules, defines, externals, aliases and barrel reexports nothing uses. An oversized asset names its largest modules, and an entrypoint carrying the runtime recommends `optimization.runtimeChunk`. Enable every check not set individually with `performance.all`, report hints in stats only with `performance.hints: "stats"`, and get them in a stable order that leaves the build hashes unchanged. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Add the `descriptionRelativePath` module rule condition. (by [@alexander-akait](https://github.com/alexander-akait) in [#21705](https://github.com/webpack/webpack/pull/21705))

- Add OS-independent `glob` matching to module rules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21771](https://github.com/webpack/webpack/pull/21771))

- Report inner-graph, AMD and bare `module` bailouts in `optimizationBailout`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21740](https://github.com/webpack/webpack/pull/21740))

- Allow marking externals as side-effect-free with a `sideEffects` flag. (by [@alexander-akait](https://github.com/alexander-akait) in [#21712](https://github.com/webpack/webpack/pull/21712))

- Give externals the original request of a context module element. (by [@alexander-akait](https://github.com/alexander-akait) in [#21780](https://github.com/webpack/webpack/pull/21780))

- Add the `externalsPresets.nodeModules` preset with an `allowlist` option to externalize installed packages, replacing the `webpack-node-externals` plugin. (by [@alexander-akait](https://github.com/alexander-akait) in [#21569](https://github.com/webpack/webpack/pull/21569))

- Add `output.library.umdAmdContainer` for an AMD-style loader branch in UMD. (by [@hai-x](https://github.com/hai-x) in [#21770](https://github.com/webpack/webpack/pull/21770))

- Resolve `@custom-media` values that are `true` / `false` or name another custom media. (by [@alexander-akait](https://github.com/alexander-akait) in [#21624](https://github.com/webpack/webpack/pull/21624))

- Add the `__webpack_css_server_styles__` module variable to read the CSS collected while rendering without a DOM, and keep that CSS in the order the styles were applied. (by [@alexander-akait](https://github.com/alexander-akait) in [#21576](https://github.com/webpack/webpack/pull/21576))

- Patch the HTML `<head>` in place on hot update instead of forcing a full reload, including when a `<script>` that never executed is removed. (by [@alexander-akait](https://github.com/alexander-akait) in [#21624](https://github.com/webpack/webpack/pull/21624))

- Scope counter names in CSS modules; fix the `counter()` counter-style and `animation` timeline keywords. (by [@alexander-akait](https://github.com/alexander-akait) in [#21600](https://github.com/webpack/webpack/pull/21600))

- Derive `import defer` / `import source` from the target and fix the source phase. (by [@alexander-akait](https://github.com/alexander-akait) in [#21810](https://github.com/webpack/webpack/pull/21810))

- Emit analyzable ESM urls for chunks, assets, styles, workers and wasm. (by [@alexander-akait](https://github.com/alexander-akait) in [#21788](https://github.com/webpack/webpack/pull/21788))

- Tree shake CommonJS: `module.exports` object literals, exports destructured from a `require()` binding, unused method requires, and unused side-effect-free `require()` calls and reexports. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Resolve relative entry `baseUri` values and bake one side of a hash cycle. (by [@alexander-akait](https://github.com/alexander-akait) in [#21750](https://github.com/webpack/webpack/pull/21750))

- Minify CSS further, only where the document is unchanged: shorthands and box longhands, `font-weight`, `<position>` and `font-stretch` keywords, colors (polar, Lab and `hsl()` converted to hex), numbers, times, zero units, `calc()` and every math function the spec names folded over constants, selector lists, An+B, keyframe selectors, media-feature ranges, `unicode-range`, `transition` layers, `display`, transforms, gradients, font families, identical repeated declarations, and rules an identical later one makes dead. Abilities are read off the target browsers, `vendorPrefixes` adds and drops vendor prefixes for them, and `rewriteCustomProperties` shortens custom property values. Minification never changes whether a declaration parses, and beautifying keeps every rule. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Safely minify CSS (with source maps) and HTML assets when `optimization.minimize` is enabled, unless a minimizer is already configured for them, making only transformations an engine cannot tell apart. Every rewrite is named as an option, so it can be switched off. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Minify HTML further where the parsed document is unchanged: drop redundant quotes, whitespace nothing renders, escapes text does not need, implied tags, optional end tags nothing prints behind, empty attributes and nested empty elements; fold enumerated values and casing; normalize each attribute against the element it is on; and rewrite `style`, token lists, `srcset`, `sizes`, URL, integer and boolean attributes, viewport `content`, inline `<style>` and a JSON `<script>` body through their own grammars. Adds the `optimization.minimize.html` options `collapseWhitespace`, `mergeStyles`, `minifyConditionalComments`, `minifySrcdoc`, `preserveComments`, `removeEmptyAttributes`, `removeEmptyElements`, `removeImpliedTags`, `removeRedundantAttributes`, `sortAttributes` and `sortTokenLists`, and keeps an end tag the parent, the next element or the adoption agency would otherwise restructure the tree over. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Suggest the closest name or a casing fix anywhere in a failed request. (by [@alexander-akait](https://github.com/alexander-akait) in [#21727](https://github.com/webpack/webpack/pull/21727))

- Add aggregated `shutdown` hook to `MultiCompiler`. (by [@bjohansebas](https://github.com/bjohansebas) in [#21578](https://github.com/webpack/webpack/pull/21578))

- Report which compilers changed on the MultiCompiler `done` hook. (by [@bjohansebas](https://github.com/bjohansebas) in [#21580](https://github.com/webpack/webpack/pull/21580))

- Add `[containedpath]`/`[containedfile]` placeholders, used for `[path]`/`[file]` of asset and html modules with `experiments.futureDefaults`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21592](https://github.com/webpack/webpack/pull/21592))

- Support an object for an entry's `html` that overrides `output.html` per option. (by [@alexander-akait](https://github.com/alexander-akait) in [#21574](https://github.com/webpack/webpack/pull/21574))

- Configure or exclude each asset type's minifier via `optimization.minimize`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21663](https://github.com/webpack/webpack/pull/21663))

- Support printing CSS and HTML beautified as well as minified. (by [@alexander-akait](https://github.com/alexander-akait) in [#21660](https://github.com/webpack/webpack/pull/21660))

- Add `renderEmbeddedSource`, and minify what it offers out of the box. (by [@alexander-akait](https://github.com/alexander-akait) in [#21830](https://github.com/webpack/webpack/pull/21830))

- Report bindings named `eval`, `arguments` or reserved words in ES module output. (by [@alexander-akait](https://github.com/alexander-akait) in [#21567](https://github.com/webpack/webpack/pull/21567))

- Emit no development source map for module libraries, or any with futureDefaults. (by [@alexander-akait](https://github.com/alexander-akait) in [#21839](https://github.com/webpack/webpack/pull/21839))

- Speed up builds and cut memory: faster CSS, HTML and JavaScript parsing and minification, a built-in scope analyzer replacing `eslint-scope`, faster dependency hot paths, module diagnostics, CommonJS export scanning and concatenated module renaming, runtime modules, parsers, generators and dependencies loaded only when used, one file watcher pool shared between MultiCompiler children, and lower parser, graph and startup memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Improve tree-shaking for a namespace reexported as default, and fix `import d from "./mod"; d.member` reading `undefined` in that case. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Warn on cross-kind CSS module export conflicts and let the class win. (by [@alexander-akait](https://github.com/alexander-akait) in [#21538](https://github.com/webpack/webpack/pull/21538))

- Add `output.resourceHints.dedupe` to skip prefetch links for already preloaded/prefetched chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#21386](https://github.com/webpack/webpack/pull/21386))

### Patch Changes

- Let a memory-cache etag mismatch fall through to the file cache instead of reporting a miss. (by [@alexander-akait](https://github.com/alexander-akait) in [#21624](https://github.com/webpack/webpack/pull/21624))

- Determine provided exports in dependency order, so a build's module hashes no longer depend on what the persistent cache held. (by [@alexander-akait](https://github.com/alexander-akait) in [#21630](https://github.com/webpack/webpack/pull/21630))

- Emit no dead module and no failing require for an `asset-url` external. (by [@alexander-akait](https://github.com/alexander-akait) in [#21713](https://github.com/webpack/webpack/pull/21713))

- Fix names, hidden devtools and cache reuse for CSS maps inlined into JS. (by [@alexander-akait](https://github.com/alexander-akait) in [#21558](https://github.com/webpack/webpack/pull/21558))

- Follow the HTML spec more closely when parsing and printing: frameset content, quirks paragraphs and selects, `<![CDATA[` outside foreign content as a bogus comment, `<?target data?>` as a processing instruction, `</>` dropped, comment data and DOCTYPE identifiers read from the tokenizer states, attributes merged from a repeated `<html>`/`<body>` tag, legacy JavaScript script types, void `keygen` and font format detection — and hand back the tree a parsed document was built from when printing it. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Clear a `Watching`'s `blocked` flag when its build starts, so it reports only a child actually waiting for its MultiCompiler parent. (by [@bjohansebas](https://github.com/bjohansebas) in [#21639](https://github.com/webpack/webpack/pull/21639))

- Fix AMD `define()` output using the wrong module and exports argument names. (by [@hai-x](https://github.com/hai-x) in [#21814](https://github.com/webpack/webpack/pull/21814))

- Fix `ReferenceError` from `import.meta.main` using the wrong module argument. (by [@hai-x](https://github.com/hai-x) in [#21620](https://github.com/webpack/webpack/pull/21620))

- Leave a `@namespace` URI alone instead of resolving and rewriting it as an asset. (by [@alexander-akait](https://github.com/alexander-akait) in [#21658](https://github.com/webpack/webpack/pull/21658))

- Resolve escaped CSS names, and scope a grid area cell name as one name. (by [@alexander-akait](https://github.com/alexander-akait) in [#21665](https://github.com/webpack/webpack/pull/21665))

- Track exports usage of side-effect-free modules an active import() evaluates. (by [@hai-x](https://github.com/hai-x) in [#21623](https://github.com/webpack/webpack/pull/21623))

- Resolve absolute symlink targets and treat an unreadable context as missing. (by [@alexander-akait](https://github.com/alexander-akait) in [#21647](https://github.com/webpack/webpack/pull/21647))

- Fix corrupted icon URLs in a `.webmanifest` with a BOM or non-ASCII text. (by [@alexander-akait](https://github.com/alexander-akait) in [#21655](https://github.com/webpack/webpack/pull/21655))

- Respect `strictThisContextOnImports` for `require()` member calls. (by [@hai-x](https://github.com/hai-x) in [#21601](https://github.com/webpack/webpack/pull/21601))

- Fix `import.meta`, `[object Object]` asset urls and crashes in build-time executed modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Inherit sideEffects past a type-only nested package.json for files under node_modules. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21686](https://github.com/webpack/webpack/pull/21686))

- Do not fail directory creation when the file system reports it already exists. (by [@alexander-akait](https://github.com/alexander-akait) in [#21698](https://github.com/webpack/webpack/pull/21698))

- Fix top-level `using` and `await using` declarations in modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21557](https://github.com/webpack/webpack/pull/21557))

- Fix `DefinePlugin` optional chains reading an undefined object member. (by [@lazerg](https://github.com/lazerg) in [#21823](https://github.com/webpack/webpack/pull/21823))

- Fix MultiCompiler: compute the common `outputPath` by whole path segments, run again after a dependency validation failure, and recover watch mode from a fatal child error without leaking watchings. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Keep a nested bundle's runtime tables separate when bundling webpack output. (by [@alexander-akait](https://github.com/alexander-akait) in [#21568](https://github.com/webpack/webpack/pull/21568))

- Keep the runtime out of strict mode when `output.globalObject` reads `this`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21715](https://github.com/webpack/webpack/pull/21715))

- Run an even-priority `__webpack_require__.O` handler without waiting. (by [@alexander-akait](https://github.com/alexander-akait) in [#21803](https://github.com/webpack/webpack/pull/21803))

- Treat top-level `this` in a classic worker entry as its global scope. (by [@alexander-akait](https://github.com/alexander-akait) in [#21720](https://github.com/webpack/webpack/pull/21720))

- Rehash runtime modules whose code changes under a content-named filename. (by [@alexander-akait](https://github.com/alexander-akait) in [#21828](https://github.com/webpack/webpack/pull/21828))

- Fix namespace object reexports and string export names in module library output and emit a CommonJS entry's default as `export default`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21589](https://github.com/webpack/webpack/pull/21589))

- Keep tree-shaken JSON arrays as arrays when a prototype property is read. (by [@hai-x](https://github.com/hai-x) in [#21599](https://github.com/webpack/webpack/pull/21599))

- Generate every CSS and HTML lookup table into `lib/{css,html}/data.js` from `mdn-data`, `color-name` and the spec IDL — including the value-type facts read out of the CSS value-definition grammars — leaving both `syntax.js` files algorithm only. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Support UNC paths in module and context replacement plugins. (by [@avivkeller](https://github.com/avivkeller) in [#21645](https://github.com/webpack/webpack/pull/21645))

- Emit less runtime code: shorter syntax where `output.environment` allows, no IIFE for a `RuntimeModule` without locals, no unread `__webpack_esm_id__` and `exports.id` chunk exports, and an ESM entry chunk installing its own modules from its local bindings instead of importing itself. (by [@alexander-akait](https://github.com/alexander-akait) in [#21841](https://github.com/webpack/webpack/pull/21841))

- Release the compilation and file system caches retained after `compiler.close()`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21603](https://github.com/webpack/webpack/pull/21603))

## 5.109.2

### Patch Changes

- Resolve aliases pointing at a package directory whose name ends with `.js` again. (by [@alexander-akait](https://github.com/alexander-akait) in [#21542](https://github.com/webpack/webpack/pull/21542))

- Name CSS sources in source maps by their resource path, without the `css ` prefix. (by [@bjohansebas](https://github.com/bjohansebas) in [#21536](https://github.com/webpack/webpack/pull/21536))

- Delete no longer referenced files from the filesystem cache directory after storing the cache, age them by recorded time so restored caches are cleaned too, and collect every fully expired pack in one store instead of one per build. (by [@bjohansebas](https://github.com/bjohansebas) in [#21528](https://github.com/webpack/webpack/pull/21528))

- Report `"universal"` as the loader context target for the universal target. (by [@alexander-akait](https://github.com/alexander-akait) in [#21540](https://github.com/webpack/webpack/pull/21540))

- Skip `require().prop` in dead branches gated by inlined imported constants. (by [@hai-x](https://github.com/hai-x) in [#21517](https://github.com/webpack/webpack/pull/21517))

- Annotate configuration options and public hooks in the generated types with the `@since` JSDoc tag. (by [@bjohansebas](https://github.com/bjohansebas) in [#21473](https://github.com/webpack/webpack/pull/21473))

## 5.109.1

### Patch Changes

- Fix stray semicolon emitted before an imported call following a parenthesized sequence element. (by [@alexander-akait](https://github.com/alexander-akait) in [#21533](https://github.com/webpack/webpack/pull/21533))

- Make `require(esm)` `module.exports` re-export analysis independent of module processing order. (by [@alexander-akait](https://github.com/alexander-akait) in [#21521](https://github.com/webpack/webpack/pull/21521))

- Ignore ERR_SERVER_NOT_RUNNING on lazy-compilation backend dispose so `compiler.close()` succeeds on Bun. (by [@alexander-akait](https://github.com/alexander-akait) in [#21521](https://github.com/webpack/webpack/pull/21521))

- Name the failing key when DefinePlugin fails to evaluate a `typeof` value. (by [@alexander-akait](https://github.com/alexander-akait) in [#21503](https://github.com/webpack/webpack/pull/21503))

- Improve Deno compatibility: guard `setNoDelay` and force-close connections on lazy-compilation backend dispose, and return a real `ArrayBuffer` from the Node async/sync wasm loader so `WebAssembly.instantiate` accepts it. (by [@alexander-akait](https://github.com/alexander-akait) in [#21524](https://github.com/webpack/webpack/pull/21524))

- Speed up the HTML parser and cut its peak memory: module-scope helpers/state and tokenizer callbacks, plus exact AST column pre-sizing. (by [@alexander-akait](https://github.com/alexander-akait) in [#21492](https://github.com/webpack/webpack/pull/21492))

- Track CommonJS build dependencies by parsing sources when `require.cache` children are unavailable (e.g. Bun). (by [@alexander-akait](https://github.com/alexander-akait) in [#21531](https://github.com/webpack/webpack/pull/21531))

- Cook common string-literal escapes on the JS parser fast path and own the tokenizer's cold-path readers. (by [@alexander-akait](https://github.com/alexander-akait) in [#21500](https://github.com/webpack/webpack/pull/21500))

- Build the CSS `parseA*` AST on the SoA store instead of node classes, cutting parse memory and time. (by [@alexander-akait](https://github.com/alexander-akait) in [#21498](https://github.com/webpack/webpack/pull/21498))

- Speed up and cut memory of the experimental CSS and HTML parsers: drop two derivable AST node columns, and scan long string, url, comment, and plaintext token bodies natively. (by [@alexander-akait](https://github.com/alexander-akait) in [#21504](https://github.com/webpack/webpack/pull/21504))

- Speed up non-modules CSS parsing: skip redundant token re-reads, drop selector-prelude tokens without materializing nodes, allocate rule preludes lazily, and fast-path empty list seals. (by [@alexander-akait](https://github.com/alexander-akait) in [#21511](https://github.com/webpack/webpack/pull/21511))

- Speed up stats generation and cut its peak memory: reuse cached sort comparators instead of thrashing the comparator caches on every sort, and drop redundant module-graph lookups and allocations in the extractors. (by [@alexander-akait](https://github.com/alexander-akait) in [#21506](https://github.com/webpack/webpack/pull/21506))

- Speed up CSS parsing: byte-range function-name checks, indexed sibling lookahead. (by [@bjohansebas](https://github.com/bjohansebas) in [#21520](https://github.com/webpack/webpack/pull/21520))

- Reduce allocations and redundant work across the code-generation, module-concatenation, exports/usage-analysis, hashing, and chunk-splitting hot paths. (by [@alexander-akait](https://github.com/alexander-akait) in [#21516](https://github.com/webpack/webpack/pull/21516))

- Enable the Node.js compile cache in the webpack CLI entry point. (by [@bjohansebas](https://github.com/bjohansebas) in [#21523](https://github.com/webpack/webpack/pull/21523))

- Encode the persistent cache with V8's value serializer. (by [@avivkeller](https://github.com/avivkeller) in [#21514](https://github.com/webpack/webpack/pull/21514))

- Speed up SplitChunksPlugin: reject non-subset chunk sets with 64-bit signatures, cache unnamed entry keys, and drop per-module closures. (by [@avivkeller](https://github.com/avivkeller) in [#21529](https://github.com/webpack/webpack/pull/21529))

- Initialize `NormalModule._ast` in the constructor so each instance keeps a single hidden-class shape. (by [@alexander-akait](https://github.com/alexander-akait) in [#21515](https://github.com/webpack/webpack/pull/21515))

- Reduce allocations in the binary serialization hot paths. (by [@alexander-akait](https://github.com/alexander-akait) in [#21526](https://github.com/webpack/webpack/pull/21526))

- Deduplicate and simplify several lib modules and speed up AggressiveMergingPlugin. (by [@alexander-akait](https://github.com/alexander-akait) in [#21525](https://github.com/webpack/webpack/pull/21525))

- Rename nested `const`/`let __webpack_require__` and `__webpack_exports__` declarations in bundled webpack output. (by [@hai-x](https://github.com/hai-x) in [#21508](https://github.com/webpack/webpack/pull/21508))

## 5.109.0

### Minor Changes

- Default `experiments.typescript` to `"auto"`, enabling built-in TypeScript support on Node.js >= 22.6 when no TypeScript loader is registered. (by [@alexander-akait](https://github.com/alexander-akait) in [#21398](https://github.com/webpack/webpack/pull/21398))

- Default `experiments.css`, `experiments.html` and `experiments.asyncWebAssembly` to `"auto"`, enabling built-in support unless a loader is registered for those files; modules with inline or hook-injected loaders (e.g. html-webpack-plugin templates) keep being parsed as JavaScript. (by [@alexander-akait](https://github.com/alexander-akait) in [#21365](https://github.com/webpack/webpack/pull/21365))

- Add `output.resourceHints` to emit resource hints (`preload`/`prefetch`/`modulepreload`/`preconnect`), on by default for ESM output, plus `module.parser.<type>.urlHints`, `css.fontPreload` and `javascript.dynamicImportCssPreload`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21408](https://github.com/webpack/webpack/pull/21408))

- Add built-in build progress via `infrastructureLogging.progress`, plus `estimatedTime`, `phaseTimings`, progress bar `width` and `progressBar: "auto"` on `ProgressPlugin`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21352](https://github.com/webpack/webpack/pull/21352))

- Concatenate CommonJS modules with statically analyzable exports; opt out via `optimization.concatenateModules: { commonjs: false }`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21417](https://github.com/webpack/webpack/pull/21417))

- Wrap "weird" CommonJS modules into module concatenation instead of bailing out. (by [@alexander-akait](https://github.com/alexander-akait) in [#21436](https://github.com/webpack/webpack/pull/21436))

- Add `output.html.inline` (`true | "script" | "style"`) and the `webpackInline` magic comment to inline chunk content into HTML. (by [@alexander-akait](https://github.com/alexander-akait) in [#21260](https://github.com/webpack/webpack/pull/21260))

- Add `output.html.inject` to control where chunk tags are injected. (by [@alexander-akait](https://github.com/alexander-akait) in [#21383](https://github.com/webpack/webpack/pull/21383))

- Add `output.html.title`, `output.html.meta` and `output.html.base` options for head generation. (by [@alexander-akait](https://github.com/alexander-akait) in [#21394](https://github.com/webpack/webpack/pull/21394))

- Support per-icon link attributes (`sizes`, `media`, `color`, `type`, `crossorigin`) and arrays in `output.html.favicon`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21487](https://github.com/webpack/webpack/pull/21487))

- Add `output.html.manifest` to generate and link a web app manifest with hashed icons. (by [@alexander-akait](https://github.com/alexander-akait) in [#21487](https://github.com/webpack/webpack/pull/21487))

- Add `output.html.csp` to inject a Content-Security-Policy meta with inline-content hashes and an optional nonce. (by [@alexander-akait](https://github.com/alexander-akait) in [#21487](https://github.com/webpack/webpack/pull/21487))

- Add the `output.html` `injectTags` compilation hook to inject tags (script/link/meta/…) with `injectTo` placement. (by [@alexander-akait](https://github.com/alexander-akait) in [#21487](https://github.com/webpack/webpack/pull/21487))

- Add the `output.html` `transformTags` compilation hook to mutate, remove, or move (between `<head>` and `<body>`) a page's existing `<script>`/`<link>`/`<style>`/`<meta>` tags. (by [@alexander-akait](https://github.com/alexander-akait) in [#21487](https://github.com/webpack/webpack/pull/21487))

- Extend the HTML pipeline with `html` link sources (bundled as their own emitted page) and `rel="preload"`/`"prefetch"` links bundled as chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#21346](https://github.com/webpack/webpack/pull/21346))

- Recognize more asset-bearing HTML sources: the `twitter:player:stream` meta, legacy SVG references, and Web App Manifest `icons`/`screenshots`/`shortcuts` URLs. (by [@alexander-akait](https://github.com/alexander-akait) in [#21355](https://github.com/webpack/webpack/pull/21355))

- Add `module.parser.html.as` to parse HTML as a document or an element fragment. (by [@alexander-akait](https://github.com/alexander-akait) in [#21441](https://github.com/webpack/webpack/pull/21441))

- Allow disabling a built-in HTML parser source via `type: false` in `sources`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21441](https://github.com/webpack/webpack/pull/21441))

- Export `webpack.html.HtmlModulesPlugin` with `transformHtml`/`htmlEmitted` compilation hooks. (by [@alexander-akait](https://github.com/alexander-akait) in [#21487](https://github.com/webpack/webpack/pull/21487))

- Resolve `@custom-media` (including media-type values) and `@custom-selector` in native CSS. (by [@alexander-akait](https://github.com/alexander-akait) in [#21442](https://github.com/webpack/webpack/pull/21442))

- Scope `view-transition-name`/`-group`/`-class` names and `::view-transition-*()` pseudo references in CSS modules under `customIdents`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21486](https://github.com/webpack/webpack/pull/21486))

- Add `import.meta.glob` support, with a `caseSensitive` option and consistent hidden/`node_modules` matching. (by [@alexander-akait](https://github.com/alexander-akait) in [#21385](https://github.com/webpack/webpack/pull/21385))

- Resolve `import.meta.resolve("./asset")` to the emitted asset URL via the `importMeta.resolve` parser option. (by [@alexander-akait](https://github.com/alexander-akait) in [#21415](https://github.com/webpack/webpack/pull/21415))

- Add `import.meta.env` defaults: `MODE`, `DEV`, `PROD`, `SSR` and `BASE_URL`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21440](https://github.com/webpack/webpack/pull/21440))

- Add fine-grained `import.meta` parser options. (by [@alexander-akait](https://github.com/alexander-akait) in [#21327](https://github.com/webpack/webpack/pull/21327))

- Deprecate the `importMetaContext` parser option in favor of `importMeta.webpackContext`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21360](https://github.com/webpack/webpack/pull/21360))

- Emit analyzable `new URL(…, import.meta.url)`, worker/worklet URL and `import()` references with literal specifiers for ESM module output. (by [@alexander-akait](https://github.com/alexander-akait) in [#21194](https://github.com/webpack/webpack/pull/21194))

- Compile async modules to generators for targets without async/await. (by [@alexander-akait](https://github.com/alexander-akait) in [#21410](https://github.com/webpack/webpack/pull/21410))

- Evaluate and validate the second argument of dynamic `import(specifier, options)`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21446](https://github.com/webpack/webpack/pull/21446))

- Add `module.parser.javascript.worklet` to bundle Worklet `addModule()` entries. (by [@alexander-akait](https://github.com/alexander-akait) in [#21384](https://github.com/webpack/webpack/pull/21384))

- Add `?raw`, `?url`, `?inline` and `?no-inline` asset query suffixes under `experiments.futureDefaults`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21379](https://github.com/webpack/webpack/pull/21379))

- Add an `interop` (`"default" | "esModule"`) hint for object externals to control default-export interop. (by [@alexander-akait](https://github.com/alexander-akait) in [#21371](https://github.com/webpack/webpack/pull/21371))

- Add an `amd-async` externals type that loads AMD externals without an AMD library wrapper. (by [@alexander-akait](https://github.com/alexander-akait) in [#21340](https://github.com/webpack/webpack/pull/21340))

- Support `cache.compression: "zstd"` for the filesystem cache. (by [@alexander-akait](https://github.com/alexander-akait) in [#21438](https://github.com/webpack/webpack/pull/21438))

- Warn on strict-mode-only syntax and semantic hazards in ES module output, configurable via the `strictModeViolations` parser option. (by [@alexander-akait](https://github.com/alexander-akait) in [#21387](https://github.com/webpack/webpack/pull/21387))

- Support parsers without location APIs: locations derive from node offsets and AST nodes no longer carry `loc`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21451](https://github.com/webpack/webpack/pull/21451))

- Attach the original DOM event to `ChunkLoadError` and `ScriptExternalLoadError` as `error.event`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21388](https://github.com/webpack/webpack/pull/21388))

- Add `output.wasmStreamingFallback` for wasm fallback on a wrong MIME type. (by [@alexander-akait](https://github.com/alexander-akait) in [#21299](https://github.com/webpack/webpack/pull/21299))

- Show why a module was marked as not cacheable in stats output. (by [@alexander-akait](https://github.com/alexander-akait) in [#21403](https://github.com/webpack/webpack/pull/21403))

- Expose the active `MultiWatching` on `MultiCompiler.watching`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21469](https://github.com/webpack/webpack/pull/21469))

- Resolve git merge conflicts when parsing the build-http lockfile. (by [@alexander-akait](https://github.com/alexander-akait) in [#21397](https://github.com/webpack/webpack/pull/21397))

### Patch Changes

- Fix broken HMR with `output.module` and non-`import` chunk loading by emitting a plain-JSON hot-update manifest. (by [@alexander-akait](https://github.com/alexander-akait) in [#21460](https://github.com/webpack/webpack/pull/21460))

- Fix unused CSS module exports leaking into the JS wrapper. (by [@alexander-akait](https://github.com/alexander-akait) in [#21301](https://github.com/webpack/webpack/pull/21301))

- Fix deferred import evaluation: re-throw cached errors, guard forcing a still-evaluating module, keep re-exported deferred namespaces identical, and evaluate initial-chunk deferred context imports lazily. (by [@alexander-akait](https://github.com/alexander-akait) in [#21446](https://github.com/webpack/webpack/pull/21446))

- Keep ESM live bindings for a module library's entry exports, including when the runtime is emitted as a separate chunk. (by [@alexander-akait](https://github.com/alexander-akait) in [#21349](https://github.com/webpack/webpack/pull/21349))

- Fix SplitChunks merging undersized modules into the wrong result group. (by [@alexander-akait](https://github.com/alexander-akait) in [#21356](https://github.com/webpack/webpack/pull/21356))

- Fix named id assignment reusing an already-used numbered suffix, which could produce duplicate module/chunk ids. (by [@alexander-akait](https://github.com/alexander-akait) in [#21406](https://github.com/webpack/webpack/pull/21406))

- Fix inlined non-binary asset modules with `encoding: false` emitting "undefined" instead of their content. (by [@alexander-akait](https://github.com/alexander-akait) in [#21406](https://github.com/webpack/webpack/pull/21406))

- Decode non-base64 data URIs as UTF-8 so multi-byte characters are preserved. (by [@alexander-akait](https://github.com/alexander-akait) in [#21366](https://github.com/webpack/webpack/pull/21366))

- Keep required JSON data intact when a prototype method (e.g. `arr.includes()`) is called on it. (by [@alexander-akait](https://github.com/alexander-akait) in [#21433](https://github.com/webpack/webpack/pull/21433))

- Recognize modern RegExp flags (`d`, `s`, `u`, `v`) when statically evaluating `new RegExp(...)`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21366](https://github.com/webpack/webpack/pull/21366))

- Merge object-form and dotted DefinePlugin definitions so `import.meta.env`/`process.env` are consistent across direct, whole-object and destructured access. (by [@alexander-akait](https://github.com/alexander-akait) in [#21419](https://github.com/webpack/webpack/pull/21419))

- Emit an error when an object external has no entry for the used externals type. (by [@alexander-akait](https://github.com/alexander-akait) in [#21340](https://github.com/webpack/webpack/pull/21340))

- Fix a persistent cache restore crash when a content section starts exactly on a content-buffer boundary. (by [@alexander-akait](https://github.com/alexander-akait) in [#21406](https://github.com/webpack/webpack/pull/21406))

- Restore missing `internalSerializables` entries (webpack/lib/Module and cold filesystem cache). (by [@alexander-akait](https://github.com/alexander-akait) in [#21391](https://github.com/webpack/webpack/pull/21391))

- Fix watch rebuild crash when context symlink targets lack `timestampHash`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21381](https://github.com/webpack/webpack/pull/21381))

- Fix lazy compilation backend leaking idle module entries and hanging on exit. (by [@alexander-akait](https://github.com/alexander-akait) in [#21468](https://github.com/webpack/webpack/pull/21468))

- Stop logging benign ECONNRESET client errors from the lazy compilation server. (by [@alexander-akait](https://github.com/alexander-akait) in [#21406](https://github.com/webpack/webpack/pull/21406))

- Accept compilations from another webpack copy in `getCompilationHooks` again. (by [@alexander-akait](https://github.com/alexander-akait) in [#21407](https://github.com/webpack/webpack/pull/21407))

- Fix `output.html` injection edge cases: escaping, head detection, duplicate meta tags, resource-hint/entry-tag retention with `inject: false`, and stylesheet placement. (by [@alexander-akait](https://github.com/alexander-akait) in [#21416](https://github.com/webpack/webpack/pull/21416))

- Ignore a `<base>` inside an inert `<template>` when resolving HTML URLs. (by [@alexander-akait](https://github.com/alexander-akait) in [#21441](https://github.com/webpack/webpack/pull/21441))

- Bust an HTML page's `[contenthash]` when its inlined chunk content changes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21441](https://github.com/webpack/webpack/pull/21441))

- Fix a dangling stylesheet `<link>` for a JS-only chunk in an HTML entry. (by [@alexander-akait](https://github.com/alexander-akait) in [#21441](https://github.com/webpack/webpack/pull/21441))

- Fix a malformed HTML magic comment leaking a pending `webpackInline` directive onto the next element. (by [@alexander-akait](https://github.com/alexander-akait) in [#21406](https://github.com/webpack/webpack/pull/21406))

- Fix off-by-one dropping the last character of an unterminated `url(...)` at end-of-input. (by [@alexander-akait](https://github.com/alexander-akait) in [#21406](https://github.com/webpack/webpack/pull/21406))

- Consume the trailing whitespace of a CSS hex escape when unescaping identifiers. (by [@alexander-akait](https://github.com/alexander-akait) in [#21366](https://github.com/webpack/webpack/pull/21366))

- Fix `[fullhash]` in `output.webassemblyModuleFilename` by dropping a stray brace and requesting the `getFullHash` runtime module. (by [@alexander-akait](https://github.com/alexander-akait) in [#21406](https://github.com/webpack/webpack/pull/21406))

- Fix duplicated errors/warnings in stats output when detail-less entries exceed `errorsSpace`/`warningsSpace`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21406](https://github.com/webpack/webpack/pull/21406))

- Improve module parse errors with a babel-style code frame and the module type. (by [@alexander-akait](https://github.com/alexander-akait) in [#21485](https://github.com/webpack/webpack/pull/21485))

- Fix `formatSize` rendering sizes of 1 TiB or larger as "undefined". (by [@alexander-akait](https://github.com/alexander-akait) in [#21366](https://github.com/webpack/webpack/pull/21366))

- Skip the anonymous default export `.name` fix-up when `name` is non-configurable, instead of throwing on pre-ES2015 engines. (by [@alexander-akait](https://github.com/alexander-akait) in [#21370](https://github.com/webpack/webpack/pull/21370))

- Escape `?` and `#` in context module regexp identifiers so source map names are not truncated. (by [@alexander-akait](https://github.com/alexander-akait) in [#21422](https://github.com/webpack/webpack/pull/21422))

- Resolve directory requests to their index module in scoped `DllReferencePlugin`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21437](https://github.com/webpack/webpack/pull/21437))

- Skip the `hasSymbol` check in the async module runtime when `environment.symbol` is set. (by [@alexander-akait](https://github.com/alexander-akait) in [#21423](https://github.com/webpack/webpack/pull/21423))

- Use a shared `__webpack_require__.cjs` helper for wrapped CommonJS modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21464](https://github.com/webpack/webpack/pull/21464))

- Derive ASI positions from source text instead of acorn's `onInsertedSemicolon`, so custom parsers need not collect semicolons. (by [@alexander-akait](https://github.com/alexander-akait) in [#21453](https://github.com/webpack/webpack/pull/21453))

- Avoid a second full parse for `auto` source type by downgrading module to script in place on a top-level return. (by [@alexander-akait](https://github.com/alexander-akait) in [#21455](https://github.com/webpack/webpack/pull/21455))

- Fix exponential-time side-effects analysis on cyclic module graphs by memoizing cycle-free results via Tarjan lowlink. (by [@alexander-akait](https://github.com/alexander-akait) in [#21373](https://github.com/webpack/webpack/pull/21373))

- Speed up JavaScript parsing and AST walking and reduce parser memory usage. (by [@alexander-akait](https://github.com/alexander-akait) in [#21373](https://github.com/webpack/webpack/pull/21373))

- Speed up CSS and HTML parsing and code generation and reduce parser memory usage. (by [@alexander-akait](https://github.com/alexander-akait) in [#21332](https://github.com/webpack/webpack/pull/21332))

- Speed up snapshot creation and reduce its memory usage. (by [@alexander-akait](https://github.com/alexander-akait) in [#21401](https://github.com/webpack/webpack/pull/21401))

- Reduce allocations in JS codegen, concatenation, queues and parser setup. (by [@alexander-akait](https://github.com/alexander-akait) in [#21341](https://github.com/webpack/webpack/pull/21341))

- Speed up stats generation on large builds by reusing the item context across array items. (by [@alexander-akait](https://github.com/alexander-akait) in [#21425](https://github.com/webpack/webpack/pull/21425))

- Memoize loader resolution per compilation to avoid re-resolving the same loader for every matching module. (by [@alexander-akait](https://github.com/alexander-akait) in [#21435](https://github.com/webpack/webpack/pull/21435))

- Reuse and harden webpack's shared resource parser in the loader runner. (by [@alexander-akait](https://github.com/alexander-akait) in [#21392](https://github.com/webpack/webpack/pull/21392))

- Update webpack-sources to 3.5.1 and enhanced-resolve to 5.24.2 to cut peak memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#21344](https://github.com/webpack/webpack/pull/21344))

- Inline the loader-runner package into core. (by [@alexander-akait](https://github.com/alexander-akait) in [#21249](https://github.com/webpack/webpack/pull/21249))

- Fix context hash crash on unsupported directory entries like FIFOs and sockets. (by [@hai-x](https://github.com/hai-x) in [#21484](https://github.com/webpack/webpack/pull/21484))

- Verify internalSerializables in lint:special and regenerate it in fix:special. (by [@alexander-akait](https://github.com/alexander-akait) in [#21476](https://github.com/webpack/webpack/pull/21476))

## 5.108.4

### Patch Changes

- Speed up non-CSS-Modules parsing by not building unused selector AST nodes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21324](https://github.com/webpack/webpack/pull/21324))

- Speed up non-CSS-Modules CSS parsing by dropping value tokens nothing reads. (by [@alexander-akait](https://github.com/alexander-akait) in [#21324](https://github.com/webpack/webpack/pull/21324))

- Resolve HTML asset URLs against the document `<base href>`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21329](https://github.com/webpack/webpack/pull/21329))

- Add HTML integration tests: generateError output, ignored src, null-char parse. (by [@aryanraj45](https://github.com/aryanraj45) in [#21328](https://github.com/webpack/webpack/pull/21328))

- Reduce CPU and memory overhead of HTML and CSS parsing and code generation. (by [@alexander-akait](https://github.com/alexander-akait) in [#21332](https://github.com/webpack/webpack/pull/21332))

- Reduce HTML parser memory and CPU by skipping unused AST nodes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21323](https://github.com/webpack/webpack/pull/21323))

- Reduce HTML parser memory by storing the AST in struct-of-arrays form. (by [@alexander-akait](https://github.com/alexander-akait) in [#21331](https://github.com/webpack/webpack/pull/21331))

- Key the provided-exports cache on a lazy barrel's still-lazy re-export targets. (by [@hai-x](https://github.com/hai-x) in [#21326](https://github.com/webpack/webpack/pull/21326))

- Default `output.globalObject` to `globalThis` for universal targets. (by [@alexander-akait](https://github.com/alexander-akait) in [#21314](https://github.com/webpack/webpack/pull/21314))

- Pass through `new URL(...)` directory references instead of resolving them. (by [@alexander-akait](https://github.com/alexander-akait) in [#21312](https://github.com/webpack/webpack/pull/21312))

## 5.108.3

### Patch Changes

- Speed up CSS parsing and reduce CSS AST node memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#21285](https://github.com/webpack/webpack/pull/21285))

- Fix HMR codegen crash for harmony accept with unresolved imports. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21302](https://github.com/webpack/webpack/pull/21302))

- Match harmony accept dependencies by module reference so HMR codegen handles imports without a module or chunk id. (by [@alexander-akait](https://github.com/alexander-akait) in [#21303](https://github.com/webpack/webpack/pull/21303))

## 5.108.2

### Patch Changes

- Fix lazy barrel deferral of ungrouped side-effect imports. (by [@hai-x](https://github.com/hai-x) in [#21291](https://github.com/webpack/webpack/pull/21291))

- Respect the `node:` prefix for node.js core modules used as externals. (by [@alexander-akait](https://github.com/alexander-akait) in [#21286](https://github.com/webpack/webpack/pull/21286))

## 5.108.1

### Patch Changes

- Fix invalid property access for escaped namespace imports with multi-character mangled export names. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21280](https://github.com/webpack/webpack/pull/21280))

- Add frames to ProfilingPlugin TracingStartedInBrowser event so the trace loads in Chrome DevTools. (by [@alexander-akait](https://github.com/alexander-akait) in [#21269](https://github.com/webpack/webpack/pull/21269))

## 5.108.0

### Minor Changes

- Treat top-level await and `import.meta` as ES module markers, matching Node.js syntax detection so no explicit module type is needed. (by [@alexander-akait](https://github.com/alexander-akait) in [#21218](https://github.com/webpack/webpack/pull/21218))

- Add a `bun` target that emits ESM and externalizes `bun:*` and node.js built-in modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21248](https://github.com/webpack/webpack/pull/21248))

- Support CommonJS reexports via `Object.defineProperty` value and getter descriptors. (by [@alexander-akait](https://github.com/alexander-akait) in [#21129](https://github.com/webpack/webpack/pull/21129))

- Support JSON Schema `const` when generating CLI flags from a schema. (by [@alexander-akait](https://github.com/alexander-akait) in [#21087](https://github.com/webpack/webpack/pull/21087))

- Support JSON Schema `if`/`then`/`else` when generating CLI flags from a schema. (by [@alexander-akait](https://github.com/alexander-akait) in [#21087](https://github.com/webpack/webpack/pull/21087))

- Skip import specifiers, `require()` and `import()` calls in dead conditional branches gated by inlined imported constants (`isDEV ? A : B`), evaluated via `getCondition`. (by [@hai-x](https://github.com/hai-x) in [#21136](https://github.com/webpack/webpack/pull/21136))

- CSS `localIdentName` `[hash]` now resolves to the local ident hash (matching css-loader); use `[modulehash]` for the module hash. (by [@alexander-akait](https://github.com/alexander-akait) in [#21259](https://github.com/webpack/webpack/pull/21259))

- Add CSS parser `as` option and resolve `url()` inside HTML `style` attributes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21157](https://github.com/webpack/webpack/pull/21157))

- Add dedicated module classes for all built-in module types. (by [@alexander-akait](https://github.com/alexander-akait) in [#21164](https://github.com/webpack/webpack/pull/21164))

- Support `.html`/`.css` for the default `./src` entry under the html/css experiments. (by [@alexander-akait](https://github.com/alexander-akait) in [#21039](https://github.com/webpack/webpack/pull/21039))

- Add `defineConfig` helper for typed configuration files. (by [@alexander-akait](https://github.com/alexander-akait) in [#21169](https://github.com/webpack/webpack/pull/21169))

- Add a `deno` target (with versions, e.g. `deno`, `deno2`, `deno1.40`) that emits ESM, resolves node.js built-ins via the required `node:` specifier, and keeps Deno's own import protocols (`npm:`, `jsr:`, `node:`, `http(s)://`) external. (by [@alexander-akait](https://github.com/alexander-akait) in [#21247](https://github.com/webpack/webpack/pull/21247))

- Use `module-import` for electron externals when the target supports ESM. (by [@alexander-akait](https://github.com/alexander-akait) in [#21184](https://github.com/webpack/webpack/pull/21184))

- Add `output.environment.logicalAssignment` to emit `||=` in runtime code when the target supports logical assignment operators. (by [@bjohansebas](https://github.com/bjohansebas) in [#21219](https://github.com/webpack/webpack/pull/21219))

- Resolve and rewrite asset URLs inside `<iframe srcdoc>` in HTML modules. (by [@bjohansebas](https://github.com/bjohansebas) in [#21226](https://github.com/webpack/webpack/pull/21226))

- Add HMR support for HTML modules with body/title DOM patching on update. (by [@alexander-akait](https://github.com/alexander-akait) in [#21011](https://github.com/webpack/webpack/pull/21011))

- Add `css-url` html source type extracting `url()` references from CSS-valued attributes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21250](https://github.com/webpack/webpack/pull/21250))

- Add `module.parser.html.sources` option to disable or customize URL-attribute extraction for HTML modules, with `script` / `script-module` / `stylesheet` / `stylesheet-inline` types for custom attributes (by [@alexander-akait](https://github.com/alexander-akait) in [#21022](https://github.com/webpack/webpack/pull/21022))

- Add `module.parser.html.template` option to transform HTML module source before parsing. (by [@alexander-akait](https://github.com/alexander-akait) in [#21055](https://github.com/webpack/webpack/pull/21055))

- Extract more source URLs in HTML modules (SVG, legacy and obsolete attributes). (by [@alexander-akait](https://github.com/alexander-akait) in [#21241](https://github.com/webpack/webpack/pull/21241))

- Inline `export default <const>` when the default-exported value is a primitive constant. (by [@hai-x](https://github.com/hai-x) in [#21189](https://github.com/webpack/webpack/pull/21189))

- Support `optimization.inlineExports` for better tree-shaking. (by [@hai-x](https://github.com/hai-x) in [#20973](https://github.com/webpack/webpack/pull/20973))

- Re-encode inline hash digests (`[contenthash]`/`[chunkhash]`/`[fullhash]`/`[modulehash]`) from the full content hash, so they carry full entropy and work under `optimization.realContentHash` and in dynamically-loaded chunk filenames; also preserve leading zero bytes in base-N digests. (by [@alexander-akait](https://github.com/alexander-akait) in [#21267](https://github.com/webpack/webpack/pull/21267))

- Allow tree-shaking unused calls to `/*#__NO_SIDE_EFFECTS__*/`-annotated (pure) exports across module boundaries. (by [@hai-x](https://github.com/hai-x) in [#20907](https://github.com/webpack/webpack/pull/20907))

- Defer building unused re-export targets of side-effect-free barrel modules. (by [@hai-x](https://github.com/hai-x) in [#21165](https://github.com/webpack/webpack/pull/21165))

- Keep export mangling enabled for modules whose namespace object is used as a whole value, by materializing a decoupled namespace object that keeps the original export names. (by [@alexander-akait](https://github.com/alexander-akait) in [#21234](https://github.com/webpack/webpack/pull/21234))

- Add `output.environment.let` option (paired with target's `let` capability) and emit `let`/`const` instead of `var` in generated runtime code wherever it is safe. Bindings that may be wrapped in runtime-condition `if` blocks (harmony imports, ConcatenatedModule external imports) continue to use `var` to preserve function scoping. (by [@alexander-akait](https://github.com/alexander-akait) in [#21010](https://github.com/webpack/webpack/pull/21010))

- Add `output.html` to emit an HTML file per entrypoint, injecting its JS/CSS chunks (including `dependOn` shared chunks). (by [@alexander-akait](https://github.com/alexander-akait) in [#21215](https://github.com/webpack/webpack/pull/21215))

- Add `module.parser.javascript.pureFunctions` to mark top-level names as side-effect-free for tree shaking. (by [@hai-x](https://github.com/hai-x) in [#21063](https://github.com/webpack/webpack/pull/21063))

- Add `universal` to `compiler.platform`, true for universal targets (`"universal"` or `["web", "node"]`). (by [@bjohansebas](https://github.com/bjohansebas) in [#21252](https://github.com/webpack/webpack/pull/21252))

- Add `output.strictModuleResolution` to gate the runtime `MODULE_NOT_FOUND` guard. (by [@hai-x](https://github.com/hai-x) in [#21067](https://github.com/webpack/webpack/pull/21067))

- Support an inline digest in hash path placeholders, e.g. `[contenthash:base64:8]`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21259](https://github.com/webpack/webpack/pull/21259))

- Support `[uniqueName]` and its `[uniquename]` alias in template paths. (by [@alexander-akait](https://github.com/alexander-akait) in [#21155](https://github.com/webpack/webpack/pull/21155))

- Support CSS in Node for universal targets, collecting styles for SSR. (by [@alexander-akait](https://github.com/alexander-akait) in [#21208](https://github.com/webpack/webpack/pull/21208))

- Improve commonjs, node-commonjs and global externals for universal targets. (by [@alexander-akait](https://github.com/alexander-akait) in [#21187](https://github.com/webpack/webpack/pull/21187))

- Add a `universal` target preset (browser + web worker + Node.js + Electron + NW.js) that always outputs ECMAScript modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21214](https://github.com/webpack/webpack/pull/21214))

- Support `new Worker(new URL(...))` in universal (node + web) targets by resolving the Worker constructor from `worker_threads` when no global `Worker` exists. (by [@alexander-akait](https://github.com/alexander-akait) in [#21195](https://github.com/webpack/webpack/pull/21195))

- Add `output.workerChunkFilename` and `entry.worker` for worker chunk filenames. (by [@alexander-akait](https://github.com/alexander-akait) in [#21128](https://github.com/webpack/webpack/pull/21128))

### Patch Changes

- Skip re-parsing the inlined entry module when no renaming is needed. (by [@alexander-akait](https://github.com/alexander-akait) in [#21167](https://github.com/webpack/webpack/pull/21167))

- Extend the avoidEntryIife no-parse fast path to multi-entry chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#21173](https://github.com/webpack/webpack/pull/21173))

- Reuse the binary deserialize dispatch table to speed up cache restore. (by [@alexander-akait](https://github.com/alexander-akait) in [#21175](https://github.com/webpack/webpack/pull/21175))

- Type `buildInfo` and `buildMeta` per module type with shared common properties. (by [@alexander-akait](https://github.com/alexander-akait) in [#21172](https://github.com/webpack/webpack/pull/21172))

- Avoid copying module runtime requirements when ownership is not transferred. (by [@alexander-akait](https://github.com/alexander-akait) in [#21140](https://github.com/webpack/webpack/pull/21140))

- Keep all CommonJS exports when an exported function accesses them via `this`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21179](https://github.com/webpack/webpack/pull/21179))

- Align CLI color-support detection across Node, Deno and Bun. (by [@alexander-akait](https://github.com/alexander-akait) in [#21257](https://github.com/webpack/webpack/pull/21257))

- Include the schema origin path in conflicting-schema CLI argument errors. (by [@alexander-akait](https://github.com/alexander-akait) in [#21087](https://github.com/webpack/webpack/pull/21087))

- Reject `__proto__`, `constructor` and `prototype` path segments in `cli.processArguments` to prevent prototype pollution. (by [@alexander-akait](https://github.com/alexander-akait) in [#21057](https://github.com/webpack/webpack/pull/21057))

- Speed up `Compilation.deleteAsset` and `Compilation.renameAsset` via a lazy reverse index from asset file name to containing chunks. (by [@alexander-akait](https://github.com/alexander-akait) in [#21035](https://github.com/webpack/webpack/pull/21035))

- Fix merging of inner modules' top-level declarations in concatenated modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21170](https://github.com/webpack/webpack/pull/21170))

- Reduce allocations in export hashing and concatenation name lookups. (by [@alexander-akait](https://github.com/alexander-akait) in [#21167](https://github.com/webpack/webpack/pull/21167))

- Avoid toLowerCase allocations in CSS keyword comparisons. (by [@alexander-akait](https://github.com/alexander-akait) in [#21109](https://github.com/webpack/webpack/pull/21109))

- Speed up CSS identifier escaping with a char-class lookup table. (by [@alexander-akait](https://github.com/alexander-akait) in [#21109](https://github.com/webpack/webpack/pull/21109))

- Resolve `[fullhash]` in `url()` public paths for inlined CSS export types (`style`/`text`/`css-style-sheet`) at runtime. (by [@alexander-akait](https://github.com/alexander-akait) in [#21054](https://github.com/webpack/webpack/pull/21054))

- Avoid quadratic line scan when building CSS module exports source maps. (by [@alexander-akait](https://github.com/alexander-akait) in [#21109](https://github.com/webpack/webpack/pull/21109))

- Compute CSS comment source locations lazily. (by [@alexander-akait](https://github.com/alexander-akait) in [#21109](https://github.com/webpack/webpack/pull/21109))

- Support inline hash digest and length in CSS module `localIdentName` placeholders. (by [@alexander-akait](https://github.com/alexander-akait) in [#21259](https://github.com/webpack/webpack/pull/21259))

- Resolve full CSS escapes (including hex) in CSS-Modules names, so e.g. `\75 rl()` matches `url()`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21196](https://github.com/webpack/webpack/pull/21196))

- Reduce CSS parser CPU (hoisted per-call regexes, byte-compared `@container` pure-mode keywords) and stop retaining parsed comments on the reused parser instance between modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21202](https://github.com/webpack/webpack/pull/21202))

- Reduce CSS build time and memory usage. Per-export CSS dependencies are consolidated into one dependency per module, and hot-path allocations and lookups in CSS code generation and the module-graph cache are trimmed. (by [@alexander-akait](https://github.com/alexander-akait) in [#21114](https://github.com/webpack/webpack/pull/21114))

- Cache CSS public-path placeholder offsets per module source to avoid re-materializing and re-scanning the source on every render. (by [@alexander-akait](https://github.com/alexander-akait) in [#21054](https://github.com/webpack/webpack/pull/21054))

- Fix CSS tokenizer infinite loops and dropped tokens on malformed input. (by [@alexander-akait](https://github.com/alexander-akait) in [#21102](https://github.com/webpack/webpack/pull/21102))

- Speed up CSS identifier unescaping with bulk run flushing. (by [@alexander-akait](https://github.com/alexander-akait) in [#21109](https://github.com/webpack/webpack/pull/21109))

- Skip already-visited symlink targets when resolving context hashes so cyclic symlink graphs no longer overflow the queue. (by [@alexander-akait](https://github.com/alexander-akait) in [#21088](https://github.com/webpack/webpack/pull/21088))

- Resolve `DefinePlugin` access to an undefined object member as `undefined`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21040](https://github.com/webpack/webpack/pull/21040))

- Avoid materializing dependency source locations when sorting, keeping them lazy to reduce build time and memory. (by [@alexander-akait](https://github.com/alexander-akait) in [#21228](https://github.com/webpack/webpack/pull/21228))

- Speed up serialization deserialize by replacing a Buffer.isBuffer call with a typeof check. (by [@hai-x](https://github.com/hai-x) in [#21203](https://github.com/webpack/webpack/pull/21203))

- Emit assets with absolute target paths as-is to avoid invalid Windows paths. (by [@alexander-akait](https://github.com/alexander-akait) in [#21223](https://github.com/webpack/webpack/pull/21223))

- Add `output.environment.spread`, `output.environment.hasOwn`, and `output.environment.symbol`, and use method shorthand, spread, `Object.hasOwn`, and an unguarded `Symbol` in generated runtime code where the environment supports it. (by [@alexander-akait](https://github.com/alexander-akait) in [#21188](https://github.com/webpack/webpack/pull/21188))

- Drop the unused loadScript runtime from ESM hot-update bundles. (by [@alexander-akait](https://github.com/alexander-akait) in [#21208](https://github.com/webpack/webpack/pull/21208))

- Extend value binding optimization to export default expressions. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21117](https://github.com/webpack/webpack/pull/21117))

- Reduce ExportInfo memory and cache size for inline-exports metadata. (by [@alexander-akait](https://github.com/alexander-akait) in [#21171](https://github.com/webpack/webpack/pull/21171))

- Resolve nested exports info paths iteratively to cut per-level array allocations. (by [@alexander-akait](https://github.com/alexander-akait) in [#21137](https://github.com/webpack/webpack/pull/21137))

- Fix stale incremental cache for css, html and asset/source/inline modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#21108](https://github.com/webpack/webpack/pull/21108))

- CommonJS tree-shaking no longer drops exports accessed before a deferred require binding. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21123](https://github.com/webpack/webpack/pull/21123))

- Make CSS-referenced asset available in lazy JS chunk during incremental rebuilds. (by [@alexander-akait](https://github.com/alexander-akait) in [#21100](https://github.com/webpack/webpack/pull/21100))

- Correct string/template import specifier parsing for filesystem cache build dependencies and fix module-sharing hostname validation. (by [@alexander-akait](https://github.com/alexander-akait) in [#21232](https://github.com/webpack/webpack/pull/21232))

- perf: guard isDeferred() behind experiments.deferImport in ConcatenatedModule (by [@shashank-u03](https://github.com/shashank-u03) in [#21096](https://github.com/webpack/webpack/pull/21096))

- Speed up deterministicGrouping and cached comparators on large builds. (by [@alexander-akait](https://github.com/alexander-akait) in [#21197](https://github.com/webpack/webpack/pull/21197))

- Reduce allocations on harmony/commonjs dependency hot paths. (by [@alexander-akait](https://github.com/alexander-akait) in [#21180](https://github.com/webpack/webpack/pull/21180))

- Force-load a module's new owning chunk during HMR when its only loaded chunk is removed from a runtime, so it keeps receiving updates. (by [@alexander-akait](https://github.com/alexander-akait) in [#21131](https://github.com/webpack/webpack/pull/21131))

- Fix HTML parser adoption agency to handle a `nobr` shielded by a marker. (by [@alexander-akait](https://github.com/alexander-akait) in [#21274](https://github.com/webpack/webpack/pull/21274))

- Expand HTML parser tag/attribute coverage and decode character references. (by [@alexander-akait](https://github.com/alexander-akait) in [#21159](https://github.com/webpack/webpack/pull/21159))

- Speed up and reduce allocations in the experimental HTML parser's tokenizer, tree builder, and entity decoder. (by [@alexander-akait](https://github.com/alexander-akait) in [#21152](https://github.com/webpack/webpack/pull/21152))

- Speed up the experimental HTML parser and reduce its memory usage. (by [@alexander-akait](https://github.com/alexander-akait) in [#21130](https://github.com/webpack/webpack/pull/21130))

- Avoid redundant HTML module work: reuse the dependency-template render across the JS and HTML code-generation passes, and memoize sentinel resolution/content hashing per source. (by [@alexander-akait](https://github.com/alexander-akait) in [#21054](https://github.com/webpack/webpack/pull/21054))

- Release inner-graph state after use and speed up inlined-export checks. (by [@alexander-akait](https://github.com/alexander-akait) in [#21167](https://github.com/webpack/webpack/pull/21167))

- Reduce JavascriptParser allocations on the walk hot path to speed up parsing and lower memory usage. (by [@alexander-akait](https://github.com/alexander-akait) in [#21139](https://github.com/webpack/webpack/pull/21139))

- Reduce CPU and memory overhead of the lazy barrel optimization. (by [@alexander-akait](https://github.com/alexander-akait) in [#21213](https://github.com/webpack/webpack/pull/21213))

- Keep the error message in module build errors on engines whose `Error.stack` omits it. (by [@alexander-akait](https://github.com/alexander-akait) in [#21239](https://github.com/webpack/webpack/pull/21239))

- Speed up module concatenation by caching repeated per-module computations. (by [@alexander-akait](https://github.com/alexander-akait) in [#21115](https://github.com/webpack/webpack/pull/21115))

- Move the `hot` flag from `Module` to `NormalModule`, where it's actually read and written. (by [@alexander-akait](https://github.com/alexander-akait) in [#21028](https://github.com/webpack/webpack/pull/21028))

- Move the `weak` flag from `Dependency` to `ModuleDependency`, where it's actually set. (by [@alexander-akait](https://github.com/alexander-akait) in [#21111](https://github.com/webpack/webpack/pull/21111))

- Avoid the entry IIFE for multiple inlined entry modules by renaming collisions. (by [@alexander-akait](https://github.com/alexander-akait) in [#21151](https://github.com/webpack/webpack/pull/21151))

- Reject `new import.defer(...)`/`new import.source(...)` with member access as a SyntaxError. (by [@alexander-akait](https://github.com/alexander-akait) in [#21211](https://github.com/webpack/webpack/pull/21211))

- Avoid `ProvidePlugin` injection for local CommonJS require bindings that use the same variable name. (by [@fireairforce](https://github.com/fireairforce) in [#21041](https://github.com/webpack/webpack/pull/21041))

- Resolve the global `new Worker(new URL(...))` to `worker_threads` on the `node` target. (by [@alexander-akait](https://github.com/alexander-akait) in [#21217](https://github.com/webpack/webpack/pull/21217))

- Use optional chaining in generated runtime code where the environment supports it. (by [@alexander-akait](https://github.com/alexander-akait) in [#21186](https://github.com/webpack/webpack/pull/21186))

- Allow output.path to be the filesystem root by treating EISDIR like EEXIST in mkdirp. (by [@alexander-akait](https://github.com/alexander-akait) in [#21223](https://github.com/webpack/webpack/pull/21223))

- Reduce memory by not retaining the source location object on every dependency. (by [@alexander-akait](https://github.com/alexander-akait) in [#21183](https://github.com/webpack/webpack/pull/21183))

- Keep the full exports object when a `require()` binding is re-exported. (by [@alexander-akait](https://github.com/alexander-akait) in [#21144](https://github.com/webpack/webpack/pull/21144))

- Replace glob-to-regexp dependency with watchpack's globToRegExp utility. (by [@hai-x](https://github.com/hai-x) in [#21176](https://github.com/webpack/webpack/pull/21176))

- Shrink the persistent cache: add a NULL_AND_I16 binary tier and inline tiny strings instead of larger far back-references. (by [@hai-x](https://github.com/hai-x) in [#21210](https://github.com/webpack/webpack/pull/21210))

- Type serializer read/write contexts with positional tuples and fix a ProvideSharedDependency version/request swap. (by [@alexander-akait](https://github.com/alexander-akait) in [#21201](https://github.com/webpack/webpack/pull/21201))

- Speed up buildChunkGraph by deriving block modules from the first runtime. (by [@alexander-akait](https://github.com/alexander-akait) in [#21166](https://github.com/webpack/webpack/pull/21166))

- Cache re-export target resolution in SideEffectsFlagPlugin for faster builds. (by [@alexander-akait](https://github.com/alexander-akait) in [#21085](https://github.com/webpack/webpack/pull/21085))

- Skip pure single-star passthrough modules for `export *` re-exports. (by [@alexander-akait](https://github.com/alexander-akait) in [#21085](https://github.com/webpack/webpack/pull/21085))

- Skip dependency error/warning reporting for unchanged modules on rebuilds. (by [@alexander-akait](https://github.com/alexander-akait) in [#21154](https://github.com/webpack/webpack/pull/21154))

- Use value descriptors instead of getters for const export bindings. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21021](https://github.com/webpack/webpack/pull/21021))

- Apply CSS hot updates on the Node side of a universal target. (by [@alexander-akait](https://github.com/alexander-akait) in [#21217](https://github.com/webpack/webpack/pull/21217))

- Guard CSS `style` export-type injection so it no-ops when there is no `document`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21193](https://github.com/webpack/webpack/pull/21193))

- Avoid building warning stats objects when counting warnings without a filter. (by [@alexander-akait](https://github.com/alexander-akait) in [#21198](https://github.com/webpack/webpack/pull/21198))

- Recognize forward-slash Windows absolute paths (e.g. C:/dir) consistently. (by [@alexander-akait](https://github.com/alexander-akait) in [#21223](https://github.com/webpack/webpack/pull/21223))

## 5.107.2

### Patch Changes

- Reduce per-file overhead in `ContextModuleFactory.resolveDependencies` by batching `alternativeRequests` hook calls. Previously the hook was invoked once per file in the context (with a single-item array), paying per-call overhead (closure allocation, `resolverFactory.get`, intermediate arrays in `RequireContextPlugin`) for every file. The hook is now invoked once per directory with all matched files in one batch — `RequireContextPlugin`'s tap already iterates the items array, so the output is unchanged. Steady-state rebuild on a 4000-file `require.context` drops a further ~15 ms (after the watch-mode purge fix in the same release). (by [@alexander-akait](https://github.com/alexander-akait) in [#21020](https://github.com/webpack/webpack/pull/21020))

- Include each external info's `runtimeCondition` in `ConcatenatedModule#updateHash` so changes to a concatenated external's runtime condition invalidate persistent caches instead of slipping through with the module id alone. (by [@alexander-akait](https://github.com/alexander-akait) in [#21023](https://github.com/webpack/webpack/pull/21023))

- Fix HTML `[contenthash]` for referenced asset and inline-style URL changes. (by [@alexander-akait](https://github.com/alexander-akait) in [#21018](https://github.com/webpack/webpack/pull/21018))

- Resolve chunk-hash placeholders in chunk URLs embedded into extracted HTML. (by [@alexander-akait](https://github.com/alexander-akait) in [#21018](https://github.com/webpack/webpack/pull/21018))

- Remove unnecessary `__webpack_require__` runtime helpers in ESM library output with multi-module chunks. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#21032](https://github.com/webpack/webpack/pull/21032))

- Rewrite `NormalModule#getSideEffectsConnectionState` walk as an allocation-light iterative loop instead of a generator trampoline, restoring rebuild performance lost in #20993 while keeping deep import chains stack-safe. (by [@alexander-akait](https://github.com/alexander-akait) in [#21014](https://github.com/webpack/webpack/pull/21014))

- Fix runtime `ReferenceError` on the first activation of a lazy-compiled module when `output.library.type` produces a closure-wrapped bundle (`umd`, `umd2`, `amd`, `amd-require`, `system`). (by [@alexander-akait](https://github.com/alexander-akait) in [#21013](https://github.com/webpack/webpack/pull/21013))

  External modules of these types reference closure-bound identifiers like `__WEBPACK_EXTERNAL_MODULE_react__`, supplied by the library wrapper that is generated once per chunk. When `lazyCompilation` activates an entry or import for the first time, any external dependency the lazily-built module pulls in arrives in a hot-update chunk that lives outside the original wrapper closure, so its factory body cannot resolve the closure identifier and only a manual page refresh recovers.

  The inactive `LazyCompilationProxyModule` now declares statically-enumerable externals (string and object forms of `externals`) as its own dependencies, so the initial entry chunk's library wrapper already exposes their closure identifiers. When activation later pulls in those externals through the lazily-compiled module, they resolve to the already-installed factories instead of throwing. Function and RegExp externals are not pre-populated because their effective request set isn't knowable up front.

- Fill in missing `entryOptions` when an async block joins an existing entrypoint. (by [@alexander-akait](https://github.com/alexander-akait) in [#21026](https://github.com/webpack/webpack/pull/21026))

- Release per-child `codeGenerationResults` in `MultiCompiler` and at `Compiler.close` to reduce memory retention. (by [@alexander-akait](https://github.com/alexander-akait) in [#21015](https://github.com/webpack/webpack/pull/21015))

- Reduce peak memory of `SourceMapDevToolPlugin` on large builds (closes #20961). (by [@alexander-akait](https://github.com/alexander-akait) in [#20963](https://github.com/webpack/webpack/pull/20963))

- Fix slow `require.context()` / dynamic `import()` rebuilds in watch mode (#13636). When a file inside a watched context directory changed, `NodeWatchFileSystem` would call `inputFileSystem.purge(contextDir)`. The enhanced-resolve `purge` implementation matches cache keys with `key.startsWith(contextDir)`, so the stat cache of every file under the directory was discarded on every rebuild — `ContextModuleFactory.resolveDependencies` then re-`stat`-ed the whole tree on each rebuild. Single-file rebuilds on a 4000-file context now reuse the warm stat cache, dropping median rebuild from ~1260 ms to ~650 ms in a local reproduction (≈49%). For directory items that are explicitly watched contexts, `purge` is now called with `{ exact: true }` (added in `enhanced-resolve@5.22.0`) so only the directory's own entry is invalidated; file-level changes in the same aggregated event continue to purge file stats and the parent `readdir` as before. (by [@alexander-akait](https://github.com/alexander-akait) in [#21020](https://github.com/webpack/webpack/pull/21020))

## 5.107.1

### Patch Changes

- Align the experimental HTML tokenizer with the WHATWG spec: fix offset-range bugs in the script-data, content-mode end-tag, attribute-value, and EOF states; surface tokenizer parse errors to consumers via a new `parseError` callback (`"warning"` when the tokenizer recovers and the emitted token is still well-formed, `"error"` when the offset range is incomplete — e.g. `eof-in-tag`); and add the full WHATWG named character references table so `decodeHtmlEntities` handles all named entities (including legacy bare forms like `&AMP` and multi-code-point entities like `&NotEqualTilde;`) with proper longest-prefix backtracking. (by [@alexander-akait](https://github.com/alexander-akait) in [#21000](https://github.com/webpack/webpack/pull/21000))

- Tree-shake CommonJS modules imported through a `const NAME = require(LITERAL)` binding when only static members of `NAME` are read. Previously webpack treated every export of such modules as referenced (because the bare `require()` dependency reports `EXPORTS_OBJECT_REFERENCED`), so unused `exports.x = ...` assignments remained in the bundle even with `usedExports` enabled. The parser now forwards `NAME.x` / `NAME.x()` / `NAME["x"]` accesses to the underlying `CommonJsRequireDependency` as referenced exports, falling back to the full exports object the moment `NAME` is read in any other context (passed by value, destructured later, accessed with a dynamic key, …). This brings the binding form to parity with the existing destructuring form (`const { x } = require(...)`). (by [@alexander-akait](https://github.com/alexander-akait) in [#21003](https://github.com/webpack/webpack/pull/21003))

- Fix `RangeError: Maximum call stack size exceeded` thrown from `HarmonyImportSideEffectDependency.getModuleEvaluationSideEffectsState` on long linear chains of side-effect-free imports. `NormalModule.getSideEffectsConnectionState` previously descended through `HarmonyImportSideEffectDependency.getModuleEvaluationSideEffectsState` recursively, adding two stack frames per module, which overflowed V8's stack at a few thousand modules deep. The traversal is now iterative. (by [@alexander-akait](https://github.com/alexander-akait) in [#20993](https://github.com/webpack/webpack/pull/20993))

- Fix `NormalModuleFactory` parser/generator types: (by [@alexander-akait](https://github.com/alexander-akait) in [#20999](https://github.com/webpack/webpack/pull/20999))

  - `module.generator.html` now uses `HtmlGeneratorOptions` instead of `EmptyGeneratorOptions` (the `extract` option was hidden from the `createGenerator` / `generator` hook types).
  - WebAssembly (`webassembly/async`, `webassembly/sync`) generator hooks now use `EmptyGeneratorOptions` instead of `EmptyParserOptions`.
  - `NormalModuleFactory#getParser` / `createParser` / `getGenerator` / `createGenerator` are now generic over the module-type string, returning the specific parser/generator class for known types (e.g. `JavascriptParser` for `"javascript/auto"`, `CssGenerator` for `"css"`, etc.) instead of always returning the base `Parser` / `Generator`.
  - `NormalModuleCreateData` is now generic over the module type so `parser`, `parserOptions`, `generator`, and `generatorOptions` are narrowed to the specific class / options for the given `type`.

- Link import bindings used inside `define(...)` callbacks in ES modules. Previously, `HarmonyDetectionParserPlugin` skipped walking the arguments of `define` calls in harmony modules, so references to imported bindings inside an inline AMD `define` factory (e.g. `define(function () { console.log(foo); })`) were not rewritten to their imported references and could cause `ReferenceError` at runtime. Inner graph usage analysis is also fixed for the related pattern `const fn = function () { foo; }; define(fn);`. (by [@alexander-akait](https://github.com/alexander-akait) in [#20990](https://github.com/webpack/webpack/pull/20990))

- HTML-entry pipeline (`experiments.html` + `experiments.css`): emit `<link rel="stylesheet">` tags for CSS chunks reachable from a `<script src>` entry. Previously when the bundled JS imported CSS, the resulting `.css` file was emitted to disk but never referenced from the extracted HTML (no `<link>` tag), and when `splitChunks` extracted CSS into sibling chunks the HTML cloned the originating `<script>` for each one — producing `<script src="style.js">` pointing at non-existent JS filenames instead of `<link rel="stylesheet" href="style.css">`. CSS chunks are now sorted by the entrypoint's module post-order index so the `<link>` tags also appear in source import order, fixing the cascade ordering issue documented in `html-webpack-plugin#1838` and `webpack/mini-css-extract-plugin#959` for HTML-entry builds. `nonce`/`crossorigin`/`referrerpolicy` are copied from the originating tag onto the emitted `<link>`. (by [@alexander-akait](https://github.com/alexander-akait) in [#21002](https://github.com/webpack/webpack/pull/21002))

- Allow `devtool` and `SourceMapDevToolPlugin` (or multiple `SourceMapDevToolPlugin` instances) to coexist on the same asset. Previously the second instance would silently skip any asset whose `info.related.sourceMap` had already been set by an earlier instance, and even when it ran the asset had been rewrapped as a `RawSource` so no source map could be recovered — producing an empty `.map` file. The plugin now keeps a per-compilation stash of pristine source maps, namespaces its persistent cache entries by the options that affect output, and appends additional `related.sourceMap` entries instead of overwriting them. The classic workaround of pairing `devtool: 'hidden-source-map'` with a `new webpack.SourceMapDevToolPlugin({ filename: '[file].secondary.map', noSources: true })` now produces both maps in a single build. (by [@alexander-akait](https://github.com/alexander-akait) in [#21001](https://github.com/webpack/webpack/pull/21001))

- Narrow `TemplatePathFn` callback types by context. `pathData.chunk` is now non-optional for chunk filename callbacks (`output.filename`, `chunkFilename`, `cssFilename`, `cssChunkFilename`, `htmlFilename`, `htmlChunkFilename`, `optimization.splitChunks.cacheGroups[*].filename`), and `pathData.module` is non-optional for module filename callbacks (`output.assetModuleFilename`, per-module `generator.filename` / `generator.outputPath`, `module.parser.css.localIdentName`). (by [@alexander-akait](https://github.com/alexander-akait) in [#20987](https://github.com/webpack/webpack/pull/20987))

- Tighten the `CreateData` typedef in `NormalModuleFactory`. `CreateData` now represents the fully-populated value passed to the `createModule`, `module`, and `createModuleClass` hooks (`NormalModuleCreateData & { settings: ModuleSettings }`), while `ResolveData.createData` is typed as `Partial<CreateData>` to reflect the empty initial state. Plugins tapping those hooks no longer need to cast individual fields away from optional. (by [@alexander-akait](https://github.com/alexander-akait) in [#20992](https://github.com/webpack/webpack/pull/20992))

- Stop `webpackPrefetch` / `webpackPreload` magic comments from leaking across `import()` call sites that share a `webpackChunkName`. When two imports targeted the same named chunk and only one of them set `webpackPrefetch: true`, the prefetch directive was applied from every parent chunk that referenced the named chunk. Prefetch and preload orders are now resolved per `import()` call site instead of from the shared chunk group's accumulated options. (by [@alexander-akait](https://github.com/alexander-akait) in [#20994](https://github.com/webpack/webpack/pull/20994))

- Fix `[fullhash:N]` and `[hash:N]` (with length suffix) in `output.publicPath` not being interpolated at runtime. The detection regex in `RuntimePlugin` only matched `[fullhash]` / `[hash]` without a length suffix, so the `PublicPathRuntimeModule` was not flagged as a full-hash module and `__webpack_require__.p` was emitted with the placeholder `XXXX` left in place (e.g. `out/XXXX/`) instead of the real hash truncated to the requested length. (by [@alexander-akait](https://github.com/alexander-akait) in [#21004](https://github.com/webpack/webpack/pull/21004))

- Re-export `ModuleNotFoundError` from `webpack/lib/ModuleNotFoundError` for backward compatibility with old plugins that import it from that path. This re-export will be removed in webpack 6. (by [@alexander-akait](https://github.com/alexander-akait) in [#20988](https://github.com/webpack/webpack/pull/20988))

## 5.107.0

### Minor Changes

- Add `module.generator.javascript.anonymousDefaultExportName` option to control whether webpack sets `.name` to `"default"` for anonymous default export functions and classes per ES spec. Defaults to `true` for applications and `false` for libraries (when `output.library` is set) to avoid unnecessary bundle size overhead. Also extract anonymous default export `.name` fix-up into a shared runtime helper (`__webpack_require__.dn`), replacing repeated inline `Object.defineProperty` / `Object.getOwnPropertyDescriptor` calls with a single short call per module to reduce output size. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20894](https://github.com/webpack/webpack/pull/20894))

- Support module concatenation (scope hoisting) for CSS modules with `text`, `css-style-sheet`, `style`, and `link` export types (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20851](https://github.com/webpack/webpack/pull/20851))

- The `generator.exportsConvention` function form for CSS modules now accepts `string[]` in addition to `string`. (by [@alexander-akait](https://github.com/alexander-akait) in [#20914](https://github.com/webpack/webpack/pull/20914))

- Add `linkInsert` hook to `CssLoadingRuntimeModule.getCompilationHooks(compilation)` so plugin developers can control where stylesheet `<link>` elements are inserted into the document. (by [@alexander-akait](https://github.com/alexander-akait) in [#20947](https://github.com/webpack/webpack/pull/20947))

- Add `CssModulesPlugin.getCompilationHooks(compilation).orderModules` hook. (by [@alexander-akait](https://github.com/alexander-akait) in [#20978](https://github.com/webpack/webpack/pull/20978))

- Add a `pure` parser option for `css/module` and `css/auto` types matching `postcss-modules-local-by-default`'s pure mode: every selector must contain at least one local class or id, otherwise webpack emits a build error. (by [@alexander-akait](https://github.com/alexander-akait) in [#20946](https://github.com/webpack/webpack/pull/20946))

- Support CSS Modules `@value` identifiers as `@import` URLs and inside `url()` functions, e.g. `@value path: "./other.css"; @import path;` and `@value bg: "./image.png"; .a { background: url(bg); }` (by [@alexander-akait](https://github.com/alexander-akait) in [#20925](https://github.com/webpack/webpack/pull/20925))

- Add experimental TypeScript support via `experiments.typescript: true` (auto-enabled by `experiments.futureDefaults`). Uses Node.js's built-in `module.stripTypeScriptTypes` (Node.js >= 22.6 with the stable `mode: "strip"` API, including Node.js 26) to transform `.ts`, `.cts`, `.mts`, `data:text/typescript`, and `data:application/typescript` modules — no type checking, only erasable TypeScript (types, generics, `import type`, casts). `.tsx`/JSX and non-erasable syntax (`enum`, `namespace`, parameter-property constructors, decorator metadata) are NOT supported; use a TSX-capable loader (e.g. `ts-loader`, `swc-loader`) for those. (by [@alexander-akait](https://github.com/alexander-akait) in [#20964](https://github.com/webpack/webpack/pull/20964))

- Added an `experiments.html` flag that reserves the `html` module type for the first-class HTML entry-point support. (by [@aryanraj45](https://github.com/aryanraj45) in [#20902](https://github.com/webpack/webpack/pull/20902))

- Preserve `defer` / `source` import phase keywords on external dependencies in ESM output, the same way import attributes are preserved. (by [@alexander-akait](https://github.com/alexander-akait) in [#20934](https://github.com/webpack/webpack/pull/20934))

- Support the `#__NO_SIDE_EFFECTS__` annotation to mark functions as pure for better tree-shaking. (by [@hai-x](https://github.com/hai-x) in [#20775](https://github.com/webpack/webpack/pull/20775))

- Add `module.generator.html.extract` for HTML modules and the matching `output.htmlFilename` / `output.htmlChunkFilename` filename templates (defaults derived from `output.filename` / `output.chunkFilename` with `.js` swapped for `.html`, mirroring the CSS pipeline). When extraction is on, the parsed and URL-rewritten HTML is emitted as a standalone `.html` output file alongside the module's JavaScript export. (by [@alexander-akait](https://github.com/alexander-akait) in [#20979](https://github.com/webpack/webpack/pull/20979))

- Add `"module-sync"` to default `conditionNames` for resolver defaults to align with Node.js, which exposes the `module-sync` community condition for synchronously-loadable ESM. (by [@alexander-akait](https://github.com/alexander-akait) in [#20933](https://github.com/webpack/webpack/pull/20933))

### Patch Changes

- Fix CSS modules `composes` so `composes: foo from "./self.module.css"` from inside `self.module.css` no longer creates a duplicate module instance. Fix CSS modules `composes` parsing so `local()` and `global()` function wrappers are tracked per class name. Fix CSS modules `composes: ... from "<file>"` so the composed files load in an order consistent with every rule's local composes order, instead of source first-appearance order. (by [@alexander-akait](https://github.com/alexander-akait) in [#20929](https://github.com/webpack/webpack/pull/20929))

- Avoid emitting the `__webpack_require__` runtime in CSS bundles when all imported CSS modules were concatenated into the same scope. (by [@alexander-akait](https://github.com/alexander-akait) in [#20936](https://github.com/webpack/webpack/pull/20936))

- Recompute the CSS chunk's `[contenthash]` and the rendered CSS bytes when an asset referenced by `url()`/`src()`/string in CSS changes its hashed filename. (by [@alexander-akait](https://github.com/alexander-akait) in [#20938](https://github.com/webpack/webpack/pull/20938))

- Embed an inline `sourceMappingURL` data URI inside the CSS when the `parser.exportType` option are `text`, `style`, or `css-style-sheet`. Also merge `@import`ed CSS at build time for `text` and `css-style-sheet` exportTypes so the bundle ships a single accurate inline source map covering every contributing file. Map each generated CSS-module class export line in the JS bundle back to its selector position in the original CSS file (e.g. `btn: "..."` → `.btn { ... }`). (by [@alexander-akait](https://github.com/alexander-akait) in [#20886](https://github.com/webpack/webpack/pull/20886))

- Fix CSS modules deduplication so a `.module.<ext>` file imported both directly (JS) and via icss (`composes from` / `:import`) becomes a single module instance. (by [@alexander-akait](https://github.com/alexander-akait) in [#20929](https://github.com/webpack/webpack/pull/20929))

- Preserve `@charset` at-rule when CSS modules use `exportType: "text"`. (by [@alexander-akait](https://github.com/alexander-akait) in [#20912](https://github.com/webpack/webpack/pull/20912))

- Resolve `[hash]`/`[fullhash]` placeholders in `output.publicPath` when generating `url()` references for `experiments.css`. (by [@alexander-akait](https://github.com/alexander-akait) in [#20879](https://github.com/webpack/webpack/pull/20879))

- Fix HMR for concatenated CSS modules with `style` exportType by using stable per-module identifiers for injected style elements and tracking inner module IDs of concatenated modules in HMR records (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20911](https://github.com/webpack/webpack/pull/20911))

- Fix CSS Modules `@value` resolution when the same local name is imported from multiple modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#20940](https://github.com/webpack/webpack/pull/20940))

- Fix `typeof ns.default` / `ns.default instanceof X` on a static `import defer * as ns from "./mod"` for `default-only` and `default-with-named` external modules under `optimization.concatenateModules`. The concatenated-module rewrite was collapsing `ns.default` to the deferred-namespace proxy itself instead of routing through the optimized `.a` getter (which lazily evaluates the module and returns its default value), so `typeof ns.default` observed `"object"` (the proxy) rather than the type of the default. The `dynamic` exportsType already used `.a` correctly; default-only and default-with-named now match. (by [@alexander-akait](https://github.com/alexander-akait) in [#20910](https://github.com/webpack/webpack/pull/20910))

- Make `import defer * as ns` more spec-compliant: `ns.x = value` no longer triggers module evaluation (per the TC39 import-defer `[[Set]]` algorithm), and the deferred namespace is now a distinct object from the eager namespace, with the same Deferred Module Namespace Exotic Object shared across defer-import call sites for the same module. (by [@alexander-akait](https://github.com/alexander-akait) in [#20913](https://github.com/webpack/webpack/pull/20913))

- Fixed spec deviations in the deferred namespace object returned by `__webpack_require__.z` (`import defer * as ns` / `import.defer(...)`). (by [@alexander-akait](https://github.com/alexander-akait) in [#20910](https://github.com/webpack/webpack/pull/20910))

- Drop the `__webpack_require__`, `__webpack_require__.d`, and `__webpack_require__.o` runtime helpers from `library: { type: "module" }` bundles when the on-demand exports source they were emitted for ends up dropped (e.g. a single concatenated entry without an IIFE). (by [@alexander-akait](https://github.com/alexander-akait) in [#20901](https://github.com/webpack/webpack/pull/20901))

- Resolve the static specifier of a dynamic `import()` whose argument is a side-effect-free `SequenceExpression`, e.g. `import((1, 0, "./mod.js"))` is now treated the same as `import("./mod.js")` instead of being rejected as unresolvable. (by [@alexander-akait](https://github.com/alexander-akait) in [#20917](https://github.com/webpack/webpack/pull/20917))

- Stable shared module ids and runtime-chunk emission order. (by [@imccausl](https://github.com/imccausl) in [#20860](https://github.com/webpack/webpack/pull/20860))

- Fix snapshot validity check for context dependencies in watch mode by treating watchpack's existence-only entries (`{}`) as cache misses. (by [@alexander-akait](https://github.com/alexander-akait) in [#20916](https://github.com/webpack/webpack/pull/20916))

- Support no-expression template literals in computed member access (e.g. ``import.meta[`url`]``). (by [@alexander-akait](https://github.com/alexander-akait) in [#20889](https://github.com/webpack/webpack/pull/20889))

- Improve tree-shaking in `isPure`: handle more expression types (`ArrayExpression`, `ObjectExpression`, `NewExpression`, `ChainExpression`, `UnaryExpression` (safe operators), `MetaProperty`, `TaggedTemplateExpression`, `BinaryExpression` (strict equality)), prevent `/*#__PURE__*/` comments from leaking across `ObjectExpression` properties, and detect PURE comments inside `TemplateLiteral` interpolations. (by [@alexander-akait](https://github.com/alexander-akait) in [#20723](https://github.com/webpack/webpack/pull/20723))

- Reject `new import.defer(...)` and `new import.source(...)` as a parse-time `SyntaxError`, matching the spec — `ImportCall` is a `CallExpression` and is not a valid operand of `new`. Parenthesized forms (`new (import.defer(...))`) remain valid and continue to throw `TypeError` at runtime as before. (by [@alexander-akait](https://github.com/alexander-akait) in [#20917](https://github.com/webpack/webpack/pull/20917))

- Escape `#` characters that appear inside a path-shaped request's directory portion before passing the request to the resolver, so projects located in directories like `/home/user/proj#1` (and tools like webpack-dev-server that build entry requests with query strings) resolve correctly. The escape only kicks in when the request contains both a `#` in the path portion and a `?` query string — paths without a query keep their existing semantics. (by [@alexander-akait](https://github.com/alexander-akait) in [#20980](https://github.com/webpack/webpack/pull/20980))

- Silence unhandled rejection from the prefetch trigger when chunk loading fails. The `ensureChunkHandlers.prefetch` runtime created `Promise.all(promises).then(...)` whose result is discarded by `__webpack_require__.e`. If chunk loading rejected (e.g. `chunkLoadTimeout`), that dangling chain produced an unhandled rejection. Prefetch is best-effort, so a no-op rejection handler is now attached. (by [@alexander-akait](https://github.com/alexander-akait) in [#20898](https://github.com/webpack/webpack/pull/20898))

- Align `require()` of an ES module with Node.js's [`require(esm)`](https://nodejs.org/docs/latest/api/modules.html#loading-ecmascript-modules-using-require) `"module.exports"` named-export convention. When CommonJS `require()` resolves to an ES module that exports a binding with the literal string name `"module.exports"` (e.g. `export { value as "module.exports" }`), `require()` now returns the value of that export instead of the module's namespace object — matching Node.js v22.12+/v23+ behavior and easing migration of dual ESM/CJS libraries that rely on `module.exports = …`. The unwrap applies to plain `require()`, `require().foo`, calls (`require()(…)`), destructuring, and to CJS wrappers like `module.exports = require(esm)` / `exports.x = require(esm)`. (by [@alexander-akait](https://github.com/alexander-akait) in [#20981](https://github.com/webpack/webpack/pull/20981))

- Remove outdated `@types/eslint-scope` package from dependencies. (by [@alexander-akait](https://github.com/alexander-akait) in [#20869](https://github.com/webpack/webpack/pull/20869))

- Fix `export *` resolution when a star-reexported module re-exports a name back to the importer cyclically. Previously, in a graph where `a` does `export * from "./b"; export * from "./c";` and `b` does `export { foo } from "./a";` while `c` provides the actual `foo` binding, webpack hoisted `foo` from `b` into `a`'s namespace without per-name cycle detection — emitting a getter chain (`a.foo` → `b.foo` → `a.foo`) that threw "Maximum call stack size exceeded" at runtime. The TC39 `ResolveExport` algorithm requires the cyclic branch to return null and the star loop to fall through to the non-cyclic source. (by [@alexander-akait](https://github.com/alexander-akait) in [#20959](https://github.com/webpack/webpack/pull/20959))

- Preserve `using` declaration initializers when the inner graph optimization is enabled. (by [@hai-x](https://github.com/hai-x) in [#20906](https://github.com/webpack/webpack/pull/20906))

- Fixed typescript types. (by [@alexander-akait](https://github.com/alexander-akait) in [#20880](https://github.com/webpack/webpack/pull/20880))

- Bump `webpack-sources` to `^3.4.1` and feed asset bytes into hashes via the new `Source.prototype.buffers()` API. For large `ConcatSource`/`ReplaceSource` outputs this avoids the intermediate `Buffer.concat` that `source.buffer()` performs, removing a peak-memory spike equal to the source's total size on each hashed asset (`AssetGenerator.getFullContentHash`, `CssIcssExportDependency` content hashing, and `RealContentHashPlugin`). A small benchmark on a 64 MiB `ConcatSource` shows ~64 MiB lower peak external memory and ~45% faster hashing. (by [@alexander-akait](https://github.com/alexander-akait) in [#20897](https://github.com/webpack/webpack/pull/20897))

## 5.106.2

### Patch Changes

- CSS @import now inherits the parent module's exportType, so a file configured as "text" correctly creates a style tag when @imported by a "style" parent. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20838](https://github.com/webpack/webpack/pull/20838))

- Make asset modules available in JS context when referenced from both CSS and a lazily compiled JS chunk. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20801](https://github.com/webpack/webpack/pull/20801))

- Include missing generator options in hash to ensure persistent cache invalidation when configuration changes (CssGenerator `exportsOnly`, JsonGenerator `JSONParse`, WebAssemblyGenerator `mangleImports`). (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20821](https://github.com/webpack/webpack/pull/20821))

- Fix `||` default value handling in ProgressPlugin and ManifestPlugin that incorrectly overrode user-provided falsy values (e.g. `modules: false`, `entries: false`, `entrypoints: false`). (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20823](https://github.com/webpack/webpack/pull/20823))

- Migrate from `mime-types` to `mime-db`. (by [@alexander-akait](https://github.com/alexander-akait) in [#20812](https://github.com/webpack/webpack/pull/20812))

- Handle `@charset` at-rules in CSS modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#20831](https://github.com/webpack/webpack/pull/20831))

- Marked all experimental options in types. (by [@alexander-akait](https://github.com/alexander-akait) in [#20814](https://github.com/webpack/webpack/pull/20814))

## 5.106.1

### Patch Changes

- Fix two ES5-environment regressions in the anonymous default export `.name` fix-up: the generated code referenced an undeclared `__WEBPACK_DEFAULT_EXPORT__` binding causing `ReferenceError`, and used `Reflect.defineProperty` which is not available in pre-ES2015 runtimes. The fix-up now references the real assignment target and uses `Object.defineProperty` / `Object.getOwnPropertyDescriptor`. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20796](https://github.com/webpack/webpack/pull/20796))

- Prevent `!important` from being renamed as a local identifier in CSS modules. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20798](https://github.com/webpack/webpack/pull/20798))

- Use compiler context instead of module context for CSS modules local ident hashing to avoid hash collisions when files with the same name exist in different directories. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20799](https://github.com/webpack/webpack/pull/20799))

## 5.106.0

### Minor Changes

- Add `exportType: "style"` for CSS modules to inject styles into DOM via HTMLStyleElement, similar to style-loader functionality. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20579](https://github.com/webpack/webpack/pull/20579))

- Add `context` option support for VirtualUrlPlugin (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20449](https://github.com/webpack/webpack/pull/20449))

  - The context for the virtual module. A string path. Defaults to 'auto', which will try to resolve the context from the module id.
  - Support custom context path for resolving relative imports in virtual modules
  - Add examples demonstrating context usage and filename customization

- Generate different `CssModule` instances for different `exportType` values. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20590](https://github.com/webpack/webpack/pull/20590))

- Added the `localIdentHashFunction` option to configure the hash function to be used for hashing. (by [@alexander-akait](https://github.com/alexander-akait) in [#20694](https://github.com/webpack/webpack/pull/20694))
  Additionally, the `localIdentName` option can now be a function.

- Added support for destructuring assignment `require` in cjs, allowing for tree shaking. (by [@ahabhgk](https://github.com/ahabhgk) in [#20548](https://github.com/webpack/webpack/pull/20548))

- Added the `validate` option to enable/disable validation in webpack/plugins/loaders, also implemented API to make it inside plugins. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20275](https://github.com/webpack/webpack/pull/20275))

- Added `source` support for async WASM modules. (by [@magic-akari](https://github.com/magic-akari) in [#20364](https://github.com/webpack/webpack/pull/20364))

### Patch Changes

- Add a static getSourceBasicTypes method to the Module class to prevent errors across multiple versions. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20614](https://github.com/webpack/webpack/pull/20614))

- Included fragment groups in the conflicting order warning for CSS. (by [@aryanraj45](https://github.com/aryanraj45) in [#20660](https://github.com/webpack/webpack/pull/20660))

- Avoid rendering unused top-level `__webpack_exports__` declaration when output ECMA module library. (by [@hai-x](https://github.com/hai-x) in [#20669](https://github.com/webpack/webpack/pull/20669))

- Fixed resolving in CSS modules. (by [@alexander-akait](https://github.com/alexander-akait) in [#20771](https://github.com/webpack/webpack/pull/20771))

- Allow external modules place in async chunks when output ECMA module. (by [@hai-x](https://github.com/hai-x) in [#20662](https://github.com/webpack/webpack/pull/20662))

- Implement `deprecate` flag in schema for better TypeScript support to show which options are already deprecated by the configuration (by [@bjohansebas](https://github.com/bjohansebas) in [#20432](https://github.com/webpack/webpack/pull/20432))

- Set `.name` to `"default"` for anonymous default export functions and classes per ES spec (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20773](https://github.com/webpack/webpack/pull/20773))

- Hash entry chunks after runtime chunks to prevent stale content hash references in watch mode (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20724](https://github.com/webpack/webpack/pull/20724))

- Fix multiple bugs and optimizations in CSS modules: correct third code point position in walkCssTokens number detection, fix multiline CSS comment regex, fix swapped :import/:export error message, fix comma callback incorrectly popping balanced stack, fix cache comparison missing array length check, fix match.index mutation side effect, move publicPathAutoRegex to module scope, precompute merged callbacks in consumeUntil, simplify redundant ternary in CssGenerator, fix typo GRID_TEMPLATE_ARES, remove duplicate grid-column-start, and merge duplicate getCompilationHooks calls. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20648](https://github.com/webpack/webpack/pull/20648))

- Correct url() path resolution and preserve source maps for non-link CSS export types (style, text, css-style-sheet) (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20717](https://github.com/webpack/webpack/pull/20717))

- Emit error when proxy server returns non-200 status code in HttpUriPlugin instead of silently failing. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20646](https://github.com/webpack/webpack/pull/20646))

- `import.meta` as standalone expression now returns a complete object with known properties (`url`, `webpack`, `main`, `env`) instead of an empty object `({})`, and hoists it as a module-level variable to ensure `import.meta === import.meta` identity. In `preserve-unknown` mode (ESM output), the hoisted object merges runtime `import.meta` properties via `Object.assign`. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20658](https://github.com/webpack/webpack/pull/20658))

- Fix incorrect condition in FileSystemInfo that always evaluated to false, preventing trailing slash removal from directory paths during build dependency resolution. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20649](https://github.com/webpack/webpack/pull/20649))

- fix: VirtualUrlPlugin absolute path virtual module IDs getting concatenated with compiler context (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20656](https://github.com/webpack/webpack/pull/20656))

  When a virtual module ID is an absolute path (e.g. `virtual:C:/project/user.js`), the auto-derived context was incorrectly joined with `compiler.context`, producing a concatenated path like `C:\cwd\C:\project`. Now absolute-path contexts are used directly.

- All deprecated methods and options now have `@deprecated` flag in types. (by [@alexander-akait](https://github.com/alexander-akait) in [#20707](https://github.com/webpack/webpack/pull/20707))

- Fix `CompatibilityPlugin` to correctly rename `__webpack_require__` when it appears as an arrow function parameter (e.g. `(__webpack_module, __webpack_exports, __webpack_require__) => { ... }`). (by [@hai-x](https://github.com/hai-x) in [#20661](https://github.com/webpack/webpack/pull/20661))

## 5.105.4

### Patch Changes

- Add `Module.getSourceBasicTypes` to distinguish basic source types and clarify how modules with non-basic source types like `remote` still produce JavaScript output. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20546](https://github.com/webpack/webpack/pull/20546))

- Handle `createRequire` in expressions. (by [@alexander-akait](https://github.com/alexander-akait) in [#20549](https://github.com/webpack/webpack/pull/20549))

- Fixed types for multi stats. (by [@alexander-akait](https://github.com/alexander-akait) in [#20556](https://github.com/webpack/webpack/pull/20556))

- Remove empty needless js output for normal css module. (by [@JSerFeng](https://github.com/JSerFeng) in [#20162](https://github.com/webpack/webpack/pull/20162))

- Update `enhanced-resolve` to support new features for `tsconfig.json`. (by [@alexander-akait](https://github.com/alexander-akait) in [#20555](https://github.com/webpack/webpack/pull/20555))

- Narrows export presence guard detection to explicit existence checks on namespace imports only, i.e. patterns like "x" in ns. (by [@hai-x](https://github.com/hai-x) in [#20561](https://github.com/webpack/webpack/pull/20561))

## 5.105.3

### Patch Changes

- Context modules now handle rejections correctly. (by [@alexander-akait](https://github.com/alexander-akait) in [#20455](https://github.com/webpack/webpack/pull/20455))

- Only mark asset modules as side-effect-free when `experimental.futureDefaults` is set to true, so asset-copying use cases (e.g. `import "./x.png"`) won’t break unless the option is enabled. (by [@hai-x](https://github.com/hai-x) in [#20535](https://github.com/webpack/webpack/pull/20535))

- Add the missing **webpack_exports** declaration in certain cases when bundling a JS entry together with non-JS entries (e.g., CSS entry or asset module entry). (by [@hai-x](https://github.com/hai-x) in [#20463](https://github.com/webpack/webpack/pull/20463))

- Fixed HMR failure for CSS modules with @import when exportType !== "link". When exportType is not "link", CSS modules now behave like JavaScript modules and don't require special HMR handling, allowing @import CSS to work correctly during hot module replacement. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20514](https://github.com/webpack/webpack/pull/20514))

- Fixed an issue where empty JavaScript files were generated for CSS-only entry points. The code now correctly checks if entry modules have JavaScript source types before determining whether to generate a JS file. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20454](https://github.com/webpack/webpack/pull/20454))

- Do not crash when a referenced chunk is not a runtime chunk. (by [@alexander-akait](https://github.com/alexander-akait) in [#20461](https://github.com/webpack/webpack/pull/20461))

- Fix some types. (by [@alexander-akait](https://github.com/alexander-akait) in [#20412](https://github.com/webpack/webpack/pull/20412))

- Ensure that missing module error are thrown after the interception handler (if present), allowing module interception to customize the module factory. (by [@hai-x](https://github.com/hai-x) in [#20510](https://github.com/webpack/webpack/pull/20510))

- Added `createRequire` support for ECMA modules. (by [@stefanbinoj](https://github.com/stefanbinoj) in [#20497](https://github.com/webpack/webpack/pull/20497))

- Added category for CJS reexport dependency to fix issues with ECMA modules. (by [@hai-x](https://github.com/hai-x) in [#20444](https://github.com/webpack/webpack/pull/20444))

- Implement immutable bytes for `bytes` import attribute to match tc39 spec. (by [@alexander-akait](https://github.com/alexander-akait) in [#20481](https://github.com/webpack/webpack/pull/20481))

- Fixed deterministic search for graph roots regardless of edge order. (by [@veeceey](https://github.com/veeceey) in [#20452](https://github.com/webpack/webpack/pull/20452))

## 5.105.2

### Patch Changes

- Fixed `WebpackPluginInstance` type regression. (by [@alexander-akait](https://github.com/alexander-akait) in [#20440](https://github.com/webpack/webpack/pull/20440))

## 5.105.1

### Patch Changes

- Fix VirtualUrlPlugin Windows compatibility by sanitizing cache keys and filenames. Cache keys now use `toSafePath` to replace colons (`:`) with double underscores (`__`) and sanitize other invalid characters, ensuring compatibility with Windows filesystem restrictions. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20424](https://github.com/webpack/webpack/pull/20424))

- Revert part of the createRequire generation behavior for `require("node:...")` to keep compatibility with those modules exports, e.g. `const EventEmitter = require("node:events");`. (by [@hai-x](https://github.com/hai-x) in [#20433](https://github.com/webpack/webpack/pull/20433))

- Skip guard collection when exports-presence mode is disabled to improve parsing performance. (by [@hai-x](https://github.com/hai-x) in [#20433](https://github.com/webpack/webpack/pull/20433))

## 5.105.0

### Minor Changes

- Allow resolving worker module by export condition name when using `new Worker()` (by [@hai-x](https://github.com/hai-x) in [#20353](https://github.com/webpack/webpack/pull/20353))

- Detect conditional imports to avoid compile-time linking errors for non-existent exports. (by [@hai-x](https://github.com/hai-x) in [#20320](https://github.com/webpack/webpack/pull/20320))

- Added the `tsconfig` option for the `resolver` options (replacement for `tsconfig-paths-webpack-plugin`). Can be `false` (disabled), `true` (use the default `tsconfig.json` file to search for it), a string path to `tsconfig.json`, or an object with `configFile` and `references` options. (by [@alexander-akait](https://github.com/alexander-akait) in [#20400](https://github.com/webpack/webpack/pull/20400))

- Support `import.defer()` for context modules. (by [@ahabhgk](https://github.com/ahabhgk) in [#20399](https://github.com/webpack/webpack/pull/20399))

- Added support for array values ​​to the `devtool` option. (by [@hai-x](https://github.com/hai-x) in [#20191](https://github.com/webpack/webpack/pull/20191))

- Improve rendering node built-in modules for ECMA module output. (by [@hai-x](https://github.com/hai-x) in [#20255](https://github.com/webpack/webpack/pull/20255))

- Unknown import.meta properties are now determined at runtime instead of being statically analyzed at compile time. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20312](https://github.com/webpack/webpack/pull/20312))

### Patch Changes

- Fixed ESM default export handling for `.mjs` files in Module Federation (by [@y-okt](https://github.com/y-okt) in [#20189](https://github.com/webpack/webpack/pull/20189))

- Optimized `import.meta.env` handling in destructuring assignments by using cached stringified environment definitions. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20313](https://github.com/webpack/webpack/pull/20313))

- Respect the `stats.errorStack` option in stats output. (by [@samarthsinh2660](https://github.com/samarthsinh2660) in [#20258](https://github.com/webpack/webpack/pull/20258))

- Fixed a bug where declaring a `module` variable in module scope would conflict with the default `moduleArgument`. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20265](https://github.com/webpack/webpack/pull/20265))

- Fix VirtualUrlPlugin to set resourceData.context for proper module resolution. Previously, when context was not set, it would fallback to the virtual scheme path (e.g., `virtual:routes`), which is not a valid filesystem path, causing subsequent resolve operations to fail. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20390](https://github.com/webpack/webpack/pull/20390))

- Fixed Worker self-import handling to support various URL patterns (e.g., `import.meta.url`, `new URL(import.meta.url)`, `new URL(import.meta.url, import.meta.url)`, `new URL("./index.js", import.meta.url)`). Workers that resolve to the same module are now properly deduplicated, regardless of the URL syntax used. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20381](https://github.com/webpack/webpack/pull/20381))

- Reuse the same async entrypoint for the same Worker URL within a module to avoid circular dependency warnings when multiple Workers reference the same resource. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20345](https://github.com/webpack/webpack/pull/20345))

- Fixed a bug where a self-referencing dependency would have an unused export name when imported inside a web worker. (by [@samarthsinh2660](https://github.com/samarthsinh2660) in [#20251](https://github.com/webpack/webpack/pull/20251))

- Fix missing export generation when concatenated modules in different chunks share the same runtime in module library bundles. (by [@hai-x](https://github.com/hai-x) in [#20346](https://github.com/webpack/webpack/pull/20346))

- Fixed `import.meta.env.xxx` behavior: when accessing a non-existent property, it now returns empty object instead of full object at runtime. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20289](https://github.com/webpack/webpack/pull/20289))

- Improved parsing error reporting by adding a link to the loader documentation. (by [@gaurav10gg](https://github.com/gaurav10gg) in [#20244](https://github.com/webpack/webpack/pull/20244))

- Fix typescript types. (by [@alexander-akait](https://github.com/alexander-akait) in [#20305](https://github.com/webpack/webpack/pull/20305))

- Add declaration for unused harmony import specifier. (by [@hai-x](https://github.com/hai-x) in [#20286](https://github.com/webpack/webpack/pull/20286))

- Fix compressibility of modules while retaining portability. (by [@dmichon-msft](https://github.com/dmichon-msft) in [#20287](https://github.com/webpack/webpack/pull/20287))

- Optimize source map generation: only include `ignoreList` property when it has content, avoiding empty arrays in source maps. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20319](https://github.com/webpack/webpack/pull/20319))

- Preserve star exports for dependencies in ECMA module output. (by [@hai-x](https://github.com/hai-x) in [#20293](https://github.com/webpack/webpack/pull/20293))

- Consider asset modulem to be side-effect free. (by [@hai-x](https://github.com/hai-x) in [#20352](https://github.com/webpack/webpack/pull/20352))

- Avoid generating JavaScript modules for CSS exports that are not used, reducing unnecessary output and bundle size. (by [@xiaoxiaojx](https://github.com/xiaoxiaojx) in [#20337](https://github.com/webpack/webpack/pull/20337))

## 5.104.1

### Patch Changes

- 2efd21b: Reexports runtime calculation should not accessing **WEBPACK_IMPORT_KEY** decl with var.
- c510070: Fixed a user information bypass vulnerability in the HttpUriPlugin plugin.

## 5.104.0

### Minor Changes

- d3dd841: Use method shorthand to render module content in `__webpack_modules__` object.
- d3dd841: Enhance `import.meta.env` to support object access.
- 4baab4e: Optimize dependency sorting in updateParent: sort each module only once by deferring to finishUpdateParent(), and reduce traversal count in sortWithSourceOrder by caching WeakMap values upfront.
- 04cd530: Handle more at-rules for CSS modules.
- cafae23: Added options to control the renaming of at-rules and various identifiers in CSS modules.
- d3dd841: Added `base64url`, `base62`, `base58`, `base52`, `base49`, `base36`, `base32` and `base25` digests.
- 5983843: Provide a stable runtime function variable `__webpack_global__`.
- d3dd841: Improved `localIdentName` hashing for CSS.

### Patch Changes

- 22c48fb: Added module existence check for informative error message in development mode.
- 50689e1: Use the fully qualified class name (or export name) for `[fullhash]` placeholder in CSS modules.
- d3dd841: Support universal lazy compilation.
- d3dd841: Fixed module library export definitions when multiple runtimes.
- d3dd841: Fixed CSS nesting and CSS custom properties parsing.
- d3dd841: Don't write fragment from URL to filename and apply fragment to module URL.
- aab1da9: Fixed bugs for `css/global` type.
- d3dd841: Compatibility `import.meta.filename` and `import.meta.dirname` with `eval` devtools.
- d3dd841: Handle nested `__webpack_require__`.
- 728ddb7: The speed of identifier parsing has been improved.
- 0f8b31b: Improve types.
- d3dd841: Don't corrupt `debugId` injection when `hidden-source-map` is used.
- 2179fdb: Re-validate HttpUriPlugin redirects against allowedUris, restrict to http(s) and add a conservative redirect limit to prevent SSRF and untrusted content inclusion. Redirects failing policy are rejected before caching/lockfile writes.
- d3dd841: Serialize `HookWebpackError`.
- d3dd841: Added ability to use built-in properties in dotenv and define plugin.
- 3c4319f: Optimizing the regular expression character class by specifying ranges for runtime code.
- d3dd841: Reduce collision for local indent name in CSS.
- d3dd841: Remove CSS link tags when CSS imports are removed.
