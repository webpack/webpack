# Micromark issue audit

<!-- cspell:words venv DCMAKE DCMARK DBUILD -->

Reviewed all 23 open issues at [micromark/micromark](https://github.com/micromark/micromark/issues) on 2026-12-17, excluding pull requests.
The webpack baseline is `7ed21fe031e1969d66dd5aea89b59e2ee7a1d8ee`.
The comparison includes ten alternative parser views and a micromark control.
Webpack fixes #241, #162 and #245; the code-span correction also fixes #266 with independent regression checks.

The baseline reproduced four native correctness issue groups. All four are now fixed.
The title and emphasis fixes replace the earlier micromark compatibility choices with CommonMark behavior.
There are no new native correctness failures in the checked cases: four issue groups closed, none introduced.
Streaming, extension APIs and packaging remain upstream concerns; memory remains unmeasured.

| Fix  | Input          | Before                            | After                                                                 |
| ---- | -------------- | --------------------------------- | --------------------------------------------------------------------- |
| #241 | `> a\n<b>`     | HTML outside the quote paragraph. | Inline HTML inside that paragraph, in both tree and tokenizer output. |
| #162 | `*a***b*`      | `<em>a</em>**b*`                  | `<em>a</em>*<em>b</em>`                                               |
| #245 | `[a](b (c(d))` | A link with title `c(d`.          | Literal text. Escaped parentheses and quoted titles remain valid.     |
| #266 | `` `a\n b` ``  | Code value `a  b`.                | Code value `a b`, preserving interior whitespace and physical ranges. |

**#266 is fixed:** `` `a\n b` `` now has code value `a b`. Leading ASCII spaces and tabs are removed from paragraph continuation lines before inline parsing. Interior spaces, tabs inside a line and spaces before a line ending remain content. CRLF, CR, nested containers and partial tabs retain their original source ranges.

## Reproduce

Run from the repository root with Node.js 22 or newer:

```sh
yarn setup
yarn benchmark:markdown-tools:setup
WEBPACK_MARKDOWN_ISSUES_LIVE=1 yarn test:base --runInBand --testPathPatterns=unitCases/markdown/micromark-issues.unittest.js
```

The live run checks eight pinned npm packages, including the micromark control and textlint AST.
Commonmark.js 0.31.2 and its typings are now pinned development dependencies, so default tests independently parse the exact affected source and printed forms.
The other JavaScript and WASM references remain in the existing comparison corpus.
The C/Python profile below adds cmark, MD4C and Mistune.
These are ten alternative parsers plus micromark: ten HTML outputs and one AST output per input.
Related implementations and dialect differences are identified below; they are not independent votes.
The unit suite also runs offline without `WEBPACK_MARKDOWN_ISSUES_LIVE` or the comparison corpus.
It then checks the captured semantic expectations and native round trips.

The [catalogue](../test/fixtures/markdown/_shared/micromark-issues.json) records 70 inputs and controls, independent trees, exact HTML, and explicit differences.
Sources live under [the issue fixtures](../test/fixtures/markdown/_shared/micromark-issues/).
The repeated workloads of #245, #246, #263, #265, #274 and #275 are sized fixtures, `test/fixtures/markdown/micromark-<issue>-*/`, whose counted work `invariants.unittest.js` checks.
The [test suite](../test/unitCases/markdown/micromark-issues.unittest.js) checks native parsing under both CommonMark and GFM.
It checks copy, beautify and minify against the native tree, including known differences. For #266, all ten HTML renderers also check the exact inline-code text of beautify and minify output against independent values; code blocks retain their separate rendering rules.
A passing audit therefore means the recorded disposition still holds; it does **not** mean every issue is fixed.

The independent tree comparison includes text, nesting, code values, heading levels, list starts, URLs and titles.
It resolves top-level link definitions and omits their non-rendered nodes.
It omits positions, list tightness, code metadata and reference spelling.
HTML evidence stays exact, including code whitespace; formatting differences between renderers remain visible.
Webpack prints Markdown, so its native tree is compared directly rather than rendering it through the faulty micromark compiler.

## Parser profiles and independence

| Parser        | Pinned version | Profile and limits                                                                                                                                                                                 |
| ------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| commonmark.js | 0.31.2         | CommonMark with raw HTML. JavaScript port of cmark; its behavior is not identical to the C release.                                                                                                |
| cmark         | 0.31.2         | C implementation with `--unsafe` to retain raw HTML. Tag commit `eec0eeba6d31189fd828314576494566d539b1e3`.                                                                                        |
| markdown-it   | 15.0.3         | CommonMark preset with raw HTML.                                                                                                                                                                   |
| markdown-exit | 2.1.3          | CommonMark preset. A TypeScript rewrite of markdown-it, recorded separately but grouped with that lineage.                                                                                         |
| Markdoc       | 0.7.0          | Bundled markdown-it lineage, default Markdoc dialect. Disables indented code and setext headings, escapes HTML, and uses its own output schema. These are dialect differences.                     |
| marked        | 18.4.1         | GFM and forced breaks disabled. This is not a strict CommonMark preset.                                                                                                                            |
| ironmark      | 3.4.1          | Rust/WASM HTML engine, strict preset, raw HTML enabled, tables and tasks disabled explicitly.                                                                                                      |
| MD4C          | 0.5.2          | C implementation, `md2html --commonmark`. Tag commit `729e6b8b320caa96328968ab27d7db2235e4fb47`.                                                                                                   |
| Mistune       | 3.4.0          | Python implementation, no plugins, raw HTML enabled. No claim of strict CommonMark conformance.                                                                                                    |
| textlint      | 16.1.4         | Own parser, producing TxtAST. Source ranges and raw spelling are omitted from evidence; syntax values are retained. Code-span values contain physical newlines, so this AST is not an HTML oracle. |
| micromark     | 4.0.3          | Control for the upstream reports, with HTML and protocols preserved. This is not independent evidence for its own correctness.                                                                     |

Cmark and commonmark.js share lineage.
Markdoc, markdown-exit and markdown-it share lineage.
Remark, mdast and ProseMirror wrappers would add views of existing engines, so they are not counted as additional parsers.
The results below compare concrete behavior with the specification, rather than choosing whichever output has the most votes.

### Reproduce the C and Python profile

Build the pinned C releases and install Mistune in a local environment.
These commands need Git, a C compiler and make; they leave project dependencies unchanged.

```sh
MARKDOWN_AUDIT_ROOT="$PWD/node_modules/.cache/micromark-issue-runtimes"
mkdir -p "$MARKDOWN_AUDIT_ROOT"
python3 -m venv "$MARKDOWN_AUDIT_ROOT/venv"
"$MARKDOWN_AUDIT_ROOT/venv/bin/python" -m pip install cmake==3.31.6 mistune==3.4.0
git clone --depth=1 --branch 0.31.2 https://github.com/commonmark/cmark.git "$MARKDOWN_AUDIT_ROOT/cmark"
git clone --depth=1 --branch release-0.5.2 https://github.com/mity/md4c.git "$MARKDOWN_AUDIT_ROOT/md4c"
"$MARKDOWN_AUDIT_ROOT/venv/bin/cmake" -S "$MARKDOWN_AUDIT_ROOT/cmark" -B "$MARKDOWN_AUDIT_ROOT/cmark-build" -DCMAKE_BUILD_TYPE=Release -DCMARK_TESTS=OFF -DCMARK_STATIC=ON -DCMARK_SHARED=OFF
"$MARKDOWN_AUDIT_ROOT/venv/bin/cmake" --build "$MARKDOWN_AUDIT_ROOT/cmark-build" --parallel 2
"$MARKDOWN_AUDIT_ROOT/venv/bin/cmake" -S "$MARKDOWN_AUDIT_ROOT/md4c" -B "$MARKDOWN_AUDIT_ROOT/md4c-build" -DCMAKE_BUILD_TYPE=Release -DBUILD_SHARED_LIBS=OFF
"$MARKDOWN_AUDIT_ROOT/venv/bin/cmake" --build "$MARKDOWN_AUDIT_ROOT/md4c-build" --parallel 2
WEBPACK_MARKDOWN_ISSUES_LIVE=1 \
WEBPACK_MARKDOWN_ISSUES_EXTERNAL=1 \
WEBPACK_MARKDOWN_ISSUES_CMARK="$MARKDOWN_AUDIT_ROOT/cmark-build/src/cmark" \
WEBPACK_MARKDOWN_ISSUES_MD4C="$MARKDOWN_AUDIT_ROOT/md4c-build/md2html/md2html" \
WEBPACK_MARKDOWN_ISSUES_PYTHON="$MARKDOWN_AUDIT_ROOT/venv/bin/python" \
yarn test:base --runInBand --testPathPatterns=unitCases/markdown/micromark-issues.unittest.js
```

The full comparison and the affected native regression suites run under Node.js 24.22.3.
All 70 inputs retain exact results for each reference parser.
The offline run checks the captured native expectations without requiring these tools.
Exact HTML is stored per renderer, with no whitespace normalization or majority-based expectation.
Version checks fail if a supplied runtime differs from the pinned version.

## Correctness results

| Issue                                                     | Reported behavior                                                | Webpack result                                                                                                                                      | Disposition                                                                                                                                                     |
| --------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [#272](https://github.com/micromark/micromark/issues/272) | Lists after indented code inherit paragraph restrictions.        | Starts ordered and empty lists correctly, with or without a blank line. commonmark.js and markdown-it agree.                                        | Reported bug absent. Existing boundary regression tests also cover it.                                                                                          |
| [#266](https://github.com/micromark/micromark/issues/266) | Code spans retain continuation indentation.                      | Removes paragraph-leading ASCII spaces and tabs before inline parsing, matching commonmark.js, MD4C and ironmark across the controls.               | Fixed here for paragraphs, setext headings and nested containers. Code-span interior whitespace and source ranges stay intact.                                  |
| [#260](https://github.com/micromark/micromark/issues/260) | Definitions cause following code/HTML line endings to disappear. | Native code and HTML values retain their line endings. commonmark.js agrees; markdown-it renders the same values.                                   | Native bug absent. The micromark HTML compiler remains an upstream concern.                                                                                     |
| [#259](https://github.com/micromark/micromark/issues/259) | Code after an empty container splits into several blocks.        | Produces one code block in each reproduction, retaining blank lines. commonmark.js and markdown-it agree on content.                                | Reported bug absent. Empty-blockquote HTML formatting differs between the independent renderers.                                                                |
| [#257](https://github.com/micromark/micromark/issues/257) | Odd runs of `]` prevent CDATA termination.                       | Both odd and even controls close before the next paragraph. commonmark.js and markdown-it agree.                                                    | Reported bug absent.                                                                                                                                            |
| [#254](https://github.com/micromark/micromark/issues/254) | Leading-zero list number 1 cannot interrupt a paragraph.         | Both `01)` and `001.` start lists. commonmark.js and markdown-it agree.                                                                             | Reported bug absent.                                                                                                                                            |
| [#252](https://github.com/micromark/micromark/issues/252) | A nested list inherits the outer paragraph restriction.          | Keeps the nested ordered list starting at 2 and the nested empty list. commonmark.js and markdown-it agree.                                         | Reported bug absent. The existing reference helper already handles this upstream discrepancy.                                                                   |
| [#245](https://github.com/micromark/micromark/issues/245) | Parenthesized titles accept unescaped `(`.                       | Now rejects it in resources and definitions, as commonmark.js and markdown-it do. Escaped `\(` works.                                               | Fixed here for resources and multiline definitions. The incomplete-title workload still passes the counted-work check.                                          |
| [#241](https://github.com/micromark/micromark/issues/241) | Complete HTML interrupts lazy paragraphs.                        | Now keeps `<b>` inline inside the quote/list paragraph, as commonmark.js and markdown-it do.                                                        | Fixed here in native parsing and tokenization, at EOF and newline+EOF.                                                                                          |
| [#206](https://github.com/micromark/micromark/issues/206) | A tab before two spaces cancels a hard break.                    | Keeps the tab and hard break, as commonmark.js and markdown-it do.                                                                                  | Reported bug absent. An extra soft-break control drops the tab where commonmark.js and markdown-it retain it; retain this as a separate whitespace discrepancy. |
| [#201](https://github.com/micromark/micromark/issues/201) | A fenced code block in a tight list loses line endings.          | Native code retains all lines and indentation. commonmark.js agrees. markdown-it also retains the code, with different surrounding HTML whitespace. | Native bug absent. Webpack does not expose micromark's HTML compiler.                                                                                           |
| [#189](https://github.com/micromark/micromark/issues/189) | Non-BMP symbols and punctuation misclassify emphasis delimiters. | Leaves all four symbol/punctuation cases literal, matching markdown-it and Unicode categories. commonmark.js shares micromark's bug.                | Reported bug absent. A single independent oracle would give the wrong verdict here.                                                                             |
| [#162](https://github.com/micromark/micromark/issues/162) | Adjacent emphasis leaves extra asterisks.                        | Now reuses the remaining delimiters, as commonmark.js and markdown-it do.                                                                           | Fixed here. Original delimiter-run lengths now govern reuse.                                                                                                    |

The corrected title and emphasis rules are in [the Markdown syntax documentation](./syntax.md#markdown).
The list-boundary workaround lives only in [the test reference helper](../test/helpers/markdownReference.js).
It cannot serve as independent evidence for unrelated issues.

### Baseline differences before these fixes

In this table, `\n` denotes a line ending in the input.

| Input            | Webpack native interpretation                                 | Independent interpretation                                                                       |
| ---------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `` `a\n b` ``    | Code value `a  b`. Beautify prints `` `a  b` ``.              | commonmark.js: `a b`. markdown-it: `a  b`.                                                       |
| `` * `c\n <` ``  | Code value `c  <`.                                            | commonmark.js and markdown-it: `c <`.                                                            |
| `> a\n<b>\n`     | Quote paragraph `a`, then a separate top-level HTML block.    | commonmark.js and markdown-it: quote paragraph containing `a\n` and inline `<b>`.                |
| `[a](b (c(d))`   | Link to `b` with title `c(d`. Beautify prints `[a](b "c(d")`. | commonmark.js and markdown-it: literal text.                                                     |
| `***123****456*` | One emphasis node containing strong `123` and text `**456`.   | commonmark.js and markdown-it: emphasis containing strong `123`, then emphasis containing `456`. |

Before these fixes, native round trips could preserve these defects.
Before the #266 correction, beautify turned a disputed multiline code span into an undisputed single-line span with two spaces.
That preserved webpack's tree while changing commonmark.js's interpretation.
Self-consistency alone cannot prove conformance.

## Divergences exposed by the wider comparison

Twelve additional controls cover indentation, tabs, explicit container prefixes, HTML closing tags, continued lazy lines, quoted titles, delimiter remainders, CDATA and non-BMP emoji.
The reference-parser divergences below remain recorded. Webpack now corrects #241, #162, #245 and #266.
26 existing and new regression fixtures supplement the original 44 inputs.
Raw micromark APIs remain unchanged. For the exact registered regression sources and their independently verified printed forms, the reference comparer uses commonmark.js instead.
It compares the candidate tree with a freshly parsed independent tree; a wrong candidate is still rejected.
The browser behavior checks use the same exact renderer profiles; raw micromark rendering remains available unchanged.

| Case                                              | Wider result                                                                                                                                                                                                    | Effect on the conclusion                                                                                                                 |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| #266: ordinary multiline code span                | cmark, MD4C and ironmark produce one space; marked and Mistune retain two, as webpack previously did. markdown-it lineage also retains two.                                                                     | Native parsing now follows the CommonMark paragraph indentation rule; the original foreign disagreements remain recorded.                |
| #266: code span on a lazy quote/list continuation | cmark 0.31.2 retains the extra space, despite commonmark.js 0.31.2 removing it. MD4C and ironmark remove it. Marked and Mistune retain it. An explicit list continuation agrees across HTML engines.            | The same version number on the C and JavaScript implementations does not establish identical behavior. Container controls are necessary. |
| #241: lazy HTML after a quote paragraph           | cmark, MD4C, marked and Mistune keep HTML inline inside the paragraph. textlint's AST agrees. Ironmark closes the quote and emits HTML outside it, like webpack's quote case.                                   | Webpack now follows the paragraph-interruption rule. Ironmark supplies a counterexample to unanimity among the references.               |
| #241: lazy HTML after a list item                 | Ironmark emits HTML outside the list; webpack previously formed a separate block inside the item and now keeps it inline. Other HTML-capable engines keep it inline.                                            | There are three distinct placements, not a binary parser disagreement.                                                                   |
| #162: remaining emphasis delimiters               | cmark, MD4C, marked and Mistune reuse the remaining delimiters. Ironmark and textlint share the previous webpack/micromark remainder behavior. The `**a***b*` control agrees across HTML engines.               | Webpack now reuses delimiter remainders, applying the rule of three to original run lengths.                                             |
| #245: unescaped parenthesized title               | cmark, MD4C, marked, ironmark and Mistune reject it. textlint accepts it in resources and definitions. Webpack now rejects it.                                                                                  | The specification still supports treating this as a defect; textlint supplies a counterexample to unanimous rejection.                   |
| #206: tab before a hard break                     | Cmark keeps the break but removes the tab. Most HTML engines keep both. textlint omits the hard-break node, like micromark.                                                                                     | Break detection and preservation of preceding whitespace are separate questions.                                                         |
| #206: soft-break whitespace controls              | Cmark removes trailing tabs/spaces, like webpack. commonmark.js retains them; marked also retains the trailing space in one control.                                                                            | This is a disputed whitespace behavior, not a confirmed new webpack defect. The initial two-parser comparison was insufficient.          |
| #189: non-BMP punctuation, symbols and emoji      | Cmark, MD4C, marked and Mistune leave emphasis markers literal, like webpack. Ironmark and textlint group them as strong emphasis, like commonmark.js and micromark.                                            | Broader evidence supports webpack's Unicode classification and identifies another disagreeing parser.                                    |
| #259: code after an empty list                    | Mistune puts the code inside the preceding empty list item. The other HTML-capable CommonMark profiles put it after the list, like webpack.                                                                     | The first two parsers missed this additional nesting divergence. Mistune also omits the final LF in rendered indented code.              |
| #257: CDATA termination                           | All HTML-capable profiles close odd and even runs, except micromark's odd-run failure. Marked omits the separator newline in its HTML. Markdoc escapes the construct as its dialect requires.                   | Block termination, renderer formatting and dialect support must be tracked separately.                                                   |
| #201: tight-list fenced code                      | Alternative HTML engines retain the code lines. Marked escapes apostrophes and renderers vary surrounding layout whitespace. Markdoc uses a different code-block schema. Micromark loses internal line endings. | Exact output differences do not all represent lost code content. Webpack's native code value remains correct.                            |

Textlint's multiline code-span `value` retains source line endings.
That is a syntax representation difference; this audit does not silently turn it into rendered code text.
Markdoc's escaped HTML and disabled indented code are likewise recorded without calling them CommonMark bugs.
The catalogue retains every raw output so these distinctions can be reviewed.

## Performance and memory

The added parsers were compared for syntax and rendering; the native counted-work checks below remain bounded to their original workloads.

| Issue                                                     | Native check                                         | Result and limit                                                                                                        |
| --------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [#246](https://github.com/micromark/micromark/issues/246) | Repeated quotes, nested lists and setext headings.   | All three pass counted parse-and-print scaling at 64/128 units.                                                         |
| [#263](https://github.com/micromark/micromark/issues/263) | Repeated closed quotes with emphasis.                | Passes counted scaling at 64/128 units. Webpack does not rebuild micromark event arrays.                                |
| [#265](https://github.com/micromark/micromark/issues/265) | One list or quote with many lazy continuation lines. | Both pass counted scaling at 64/128 units.                                                                              |
| [#274](https://github.com/micromark/micromark/issues/274) | Many unclosed inline HTML comments.                  | Passes counted scaling at 64/128 units.                                                                                 |
| [#275](https://github.com/micromark/micromark/issues/275) | Unmatched attention delimiters.                      | Passes counted scaling at 64/128 units.                                                                                 |
| [#243](https://github.com/micromark/micromark/issues/243) | `EditMap.consume` retains sliced segments.           | That implementation is absent from the native parser. No comparable peak-memory measurement was made.                   |
| [#271](https://github.com/micromark/micromark/issues/271) | Events retain completed tokenizer closures.          | Native trees use numeric columns rather than micromark tokenizer-context events. No retained-heap measurement was made. |

Nine workload checks include the incomplete-title shape from #245.
They use the repository's existing V8 block-count scaling relation, with no timing thresholds or new exceptions.
It flags blocks entered at least 2,048 times at 128 units when their count grows by more than 3×.
It does not count native `indexOf`, regular-expression or array-copy work.
Passing these bounded checks cannot prove asymptotic complexity, speed, peak memory or behavior at arbitrary depth.
Runtimes without synchronous inspector coverage skip the count assertion.
The checks ran under Node.js 24.22.3 here.

## Issues that cannot be repaired in webpack's native parser

| Issue                                                     | Why it does not transfer                                                                                                        | Where a repair belongs                                                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| [#250](https://github.com/micromark/micromark/issues/250) | Native `parseMarkdown` and `tokenize` accept complete strings. There is no byte-chunk streaming decoder.                        | Micromark's byte decoder; callers must decode split UTF-8 chunks correctly before passing strings.         |
| [#203](https://github.com/micromark/micromark/issues/203) | Native syntax has no micromark `Effects.attempt`, `Effects.check` or container-state extension contract.                        | Micromark's extension-state handling.                                                                      |
| [#217](https://github.com/micromark/micromark/issues/217) | Native syntax is CommonJS. The reported failure is the development ESM export importing CommonJS `debug` through a Vite server. | Micromark/debug packaging or Vite dependency optimization; a bundled integration test is a different task. |

These are scope limits, not claims that the upstream bugs cannot be fixed.
Likewise, fixing native parsing cannot repair a micromark dependency used as a test reference.
Dependency fixes belong upstream rather than in production workarounds here.

## Remaining work

1. Investigate #206 whitespace against the specification; cmark agrees with webpack, while other engines preserve different whitespace.
2. Measure native peak and retained memory separately if memory guarantees are needed.

All four native correctness issue groups reproduced by the baseline are fixed. The upstream API and memory limits remain.
