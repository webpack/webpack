# Markdown comparison example

Captured on Node.js 24.22.3, Linux, from webpack revision `963b01757` plus the shared comparison stages and Markdown adapters. These measurements illustrate the report format; timings vary by machine and load.

Run the same input with:

```sh
yarn benchmark:markdown-tools
```

The full run checked six inputs with zero webpack meaning or idempotence findings. This excerpt shows CommonMark and GFM inputs, including the added parsers and the separate printer stages:

```text
CommonMark guide [commonmark] — 14.7 KB (0.6 KB gzip, 0.4 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  mdast-util-from-markdown (CommonMark)    Parse                            89      91      233  -                                                      -  -
  micromark (CommonMark)                   Parse                            30      45      235  -                                                      -  own dialect/tree
  webpack (CommonMark)                     Parse                             1       1       51  -                                                      -  -
  webpack (CommonMark)                     Print beautify                    1       1       55  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Parse + print beautify            3      13       57  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  remark (CommonMark)                      Parse                            56      69      222  -                                                      -  reference
  remark (CommonMark)                      Print beautify                   14      21      208  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  remark (CommonMark)                      Parse + print beautify           65     125      220  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  Lezer (CommonMark)                       Parse                             4       9       59  -                                                      -  own dialect/tree
  markdown-exit (CommonMark)               Parse                             2       2       51  -                                                      -  own dialect/tree
  ProseMirror (CommonMark)                 Parse                             9      11       61  -                                                      -  own dialect/tree
  ProseMirror (CommonMark)                 Print beautify                    2       3       63  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  ProseMirror (CommonMark)                 Parse + print beautify            8      25       57  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  ironmark block AST (CommonMark)          Parse                             1       1       52  -                                                      -  own dialect/tree
  ironmark block AST (CommonMark)          Print beautify                    1       1       60  14.5 KB / 0.6 KB / 0.3 KB / 0.4 KB                     -  $.children[2].children[0].children[0].value: "A quoted paragraph." !== "A quoted paragraph.\nAnother paragraph with & and *literal stars*."
  ironmark block AST (CommonMark)          Parse + print beautify            1       1       62  14.5 KB / 0.6 KB / 0.3 KB / 0.4 KB                     -  $.children[2].children[0].children[0].value: "A quoted paragraph." !== "A quoted paragraph.\nAnother paragraph with & and *literal stars*."
  commonmark.js (CommonMark)               Parse                             2       4       56  -                                                      -  own dialect/tree
  Markdoc (CommonMark)                     Parse                             7       8       78  -                                                      -  own dialect/tree
  markdown-it (CommonMark)                 Parse                             6       7       56  -                                                      -  own dialect/tree
  mdast-util-to-markdown (CommonMark)      Print beautify                   16      27      230  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  mdast-util-to-markdown (CommonMark)      Parse + print beautify           67     107      229  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -

GFM release notes [gfm] — 6.7 KB (0.5 KB gzip, 0.3 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  mdast-util-from-markdown (GFM)           Parse                            29      32      127  -                                                      -  -
  micromark (GFM)                          Parse                            18      23      142  -                                                      -  own dialect/tree
  webpack (GFM)                            Parse                             2       2       45  -                                                      -  -
  webpack (GFM)                            Print beautify                    1       1       49  6.7 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  webpack (GFM)                            Parse + print beautify            2       2       51  6.7 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  remark (GFM)                             Parse                            32      39      169  -                                                      -  reference
  remark (GFM)                             Print beautify                    8      11      160  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  remark (GFM)                             Parse + print beautify           42      52      181  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  textlint (GFM)                           Parse                             1       1       50  -                                                      -  own dialect/tree
  marked (GFM)                             Parse                             2       2       51  -                                                      -  own dialect/tree
  mdast-util-to-markdown (GFM)             Print beautify                   10      14      160  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  mdast-util-to-markdown (GFM)             Parse + print beautify           40      59      137  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  dprint (GFM)                             Parse + print beautify            2       2       55  7.1 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  prettier (GFM)                           Parse + print beautify           47      91      140  7.1 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
```

`Wall ms` and `CPU ms` are best-of-three measurements after warm-up; `Peak MB` includes the worker's loaded modules and AST preparation. `2nd` reports changes on a second print. A `-` under agreement or differences means no difference was found. Other parse-tree shapes are reported as `own dialect/tree`.

Ironmark's block-AST printer changed the two quoted paragraphs in the CommonMark guide into one paragraph. Both printer and combined rows report this difference. Dprint also reformatted embedded HTML in the marked and Prettier READMEs; mdast records that raw HTML spelling, so the structural check reports it.

The complete six-input run also reported existing parser differences against remark on webpack's README (a table cell containing `Assets`) and Prettier's README (an HTML comment followed immediately by a code fence). The webpack README's printed output also differed under remark. These remain visible in the report; webpack's own meaning check alone does not establish agreement with another parser.

Markdown has no minifier yet. This comparison prints Markdown back to Markdown; it does not benchmark HTML rendering.
