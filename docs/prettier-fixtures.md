# Prettier fixtures

`yarn import:prettier-fixtures <prettier checkout> <plugin-xml checkout>` copies native JavaScript, CSS, HTML, SVG/XML and Markdown inputs into `test/fixtures/<language>/prettier-*`.

The initial import pins:

| Repository                                                    | Release | Commit                                     |
| ------------------------------------------------------------- | ------- | ------------------------------------------ |
| [prettier/prettier](https://github.com/prettier/prettier)     | 3.10.2  | `8a71c996df67a1d16d0471c5c0c94f70fb55fdc6` |
| [prettier/plugin-xml](https://github.com/prettier/plugin-xml) | 3.4.1   | `a09a1f430c2b12efe06343d66b4ace0a37ac0a47` |

Clone those tags with `git clone --depth 1 --branch 3.10.2 https://github.com/prettier/prettier.git` and `git clone --depth 1 --branch v3.4.1 https://github.com/prettier/plugin-xml.git`.
Pass `--check` before the checkout paths to verify the imported files without writing.
The command reads local checkouts; it never executes upstream test configuration or fixture code.

## Selection

Prettier core inputs come from `tests/format/{js,css,html,markdown,misc}`.
As in its `tests/config/format-test/get-fixtures.js`, inputs are direct regular files beside `format.test.js`.
Dotfiles, `format.test.js`, `debug.log` and `.snap` outputs are excluded.
The native extensions are `.js`, `.cjs`, `.mjs`, `.wxs`, `.css`, `.wxss`, `.html`, `.xhtml`, `.svg` and `.md`.
An XHTML file tested as HTML remains HTML; standalone SVG goes into `xml/index.xml`.
The XML plugin supplies `test/fixture.xml`, which its format test reads directly.

Separate JSX, Flow, TypeScript, Less, SCSS, Angular, Vue, LWC, MJML and MDX suites need dialect support outside this import.
The `misc` MDX directories are excluded even when their inputs use `.md`.
Each manifest records excluded physical inputs from the scanned categories and their reason.
Inline or generated snippets and external package corpora are not physical inputs and are not imported.
Selection never depends on whether webpack accepts the source.

## Bytes and provenance

Each language's `_shared/prettier` directory contains the upstream MIT license, revision and a manifest.
XML plugin provenance lives separately in `_shared/prettier-xml-plugin`.
The manifest maps every upstream path to its fixture and records original byte counts and SHA-256 digests.
Equal inputs retain separate fixtures because their paths and extensions can carry different test intent.
Fixture names include a path digest, preventing collisions after shortening or changing case.

Prettier removes the first occurrence of each cursor or range placeholder before parsing.
The importer does the same for `<|>`, `<<<PRETTIER_RANGE_START>>>` and `<<<PRETTIER_RANGE_END>>>`.
It selects markers and their removal order from their offsets in the original text, before editing.
For these inputs, `original.<extension>` retains the exact upstream bytes and the manifest also hashes the processed input.
All other inputs remain byte for byte unchanged, including byte order marks, whitespace and embedded notices.
CommonJS and module extensions add explicit parse runs.
Markdown adds GFM and frontmatter print runs and uses those options for semantic comparisons, alongside the default CommonMark snapshots.

Imports update source files and generated metadata without deleting snapshots or handwritten regression expectations.
When updating an upstream revision, review removed paths in the manifest and remove their old fixture directories explicitly.
Run the language invariant tests with `-t 'prettier-'` to generate and verify only this corpus's snapshots.

## Printer comparison

Initialize `git submodule update --init --depth 1 test/external/prettier`, then run `yarn test:prettier`.
The `spec` CI job fetches this submodule and runs the comparison.
The checkout revision and installed Prettier version must match the imported manifests.
XML uses the exact `@prettier/plugin-xml` version recorded by its separate manifest.
Upstream test configuration and fixture code are never executed.

Both printers receive the same input independently, with `printWidth: 80` and `tabWidth: 2`.
JavaScript uses Prettier's Babel parser, CSS its CSS parser, HTML its HTML parser, Markdown its Markdown parser, and XML its XML plugin.
Webpack reads CommonJS/module extensions explicitly and Markdown with GFM and frontmatter, as the imported fixtures do.
The comparison preserves every output byte, including final line breaks; it never formats webpack's output through Prettier.
Both refusing an input counts as verdict agreement. One-sided refusals remain explicit differences.
Internal formatter failures always fail the test, including during baseline updates.

Each language's `_shared/prettier/format-differences.json` records existing gaps with an explanation and a digest of the input, settings and both complete outcomes.
Paired output snapshots live with the comparison suite, separately from the native fixture snapshots.
New differences, changed outcomes, resolved differences with stale records, and records for removed cases fail CI.
These records describe the existing baseline; they do not establish formatting parity or semantic correctness.
The syntax invariants continue to check meaning independently.

After reviewing a deliberate change, record the complete baseline with `WEBPACK_UPDATE_PRETTIER_BASELINE=1 yarn test:prettier --runInBand -u`.
This command refuses name filters and multiple parts, so a partial run cannot replace the baseline.
Review both the output snapshots and difference records before committing them.

## Initial verification

| Language   | Inputs | Document trees | Refusals |
| ---------- | -----: | -------------: | -------: |
| JavaScript |  1,215 |            925 |      290 |
| CSS        |    177 |            177 |        0 |
| HTML       |    170 |            170 |        0 |
| SVG/XML    |      2 |              2 |        0 |
| Markdown   |    306 |            306 |        0 |

Trees can include recovery diagnostics. JavaScript refusals are `parseProgram` results of `undefined`, retained in snapshots rather than filtered out.
The corpus includes intentional invalid inputs and unsupported proposals, so an imported fixture does not imply successful parsing.

The first invariant run exposed 123 failing fixtures; the same cases failed on the unchanged parent branch.
Their `expected.json` files record 147 scoped expectations by relation, reproduction substring and preset.
The shared matcher rejects stale expectations, including Markdown semantic differences.
These expectations document existing behavior; they do not establish correctness.

Bun 1.4.3 also refuses the valid output `for(let.a in foo)` from a parenthesized input.
One additional expectation applies only to Bun; Node still checks the fixture without that exception.
The for-in grammar excludes only a leading `let [` token sequence, so this records an engine defect.

Most JavaScript findings concern source-frequency name ranking and incomplete second-pass compression.
One valid input exposes numeric import-attribute keys losing required quotes.
CSS includes preprocessor recovery differences and two optimizer ordering gaps; HTML includes template protections and one empty-element ordering gap.
Markdown exposes duplicated container prefixes in raw HTML and link/list serialization defects.
Runtime fixes remain separate from this import and should remove the corresponding expectations.

The import also exposed a Node module-evaluation timeout race in the behavior harness.
It now tracks promises created during evaluation by identity, including Node's outer resolver, and still rejects unrelated host failures.
