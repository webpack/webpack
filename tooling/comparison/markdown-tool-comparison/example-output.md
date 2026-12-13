# Markdown comparison example

Captured on Node.js 24.22.3, Linux, from commit `f637032c2` plus the webpack-first ordering and timing precision changes. Timings vary by machine and load.

Run the same inputs with:

```sh
FIXTURE="CommonMark guide" yarn benchmark:markdown-tools
FIXTURE="GFM release notes" yarn benchmark:markdown-tools
```

Both selected runs reported zero webpack meaning or idempotence findings. These excerpts include every applicable tool and operation for the CommonMark and GFM samples:

```text
CommonMark guide [commonmark] — 14.7 KB (0.6 KB gzip, 0.4 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack (CommonMark)                     Parse                          3.88    8.81       55  -                                                      -  -
  webpack (CommonMark)                     Print beautify                 1.15    1.19       62  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Parse + print beautify         4.09    4.21       56  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  mdast-util-from-markdown (CommonMark)    Parse                         79.61   90.34      163  -                                                      -  -
  micromark (CommonMark)                   Parse                         81.27   99.79      192  -                                                      -  own dialect/tree
  remark (CommonMark)                      Parse                         51.90   61.68      186  -                                                      -  reference
  remark (CommonMark)                      Print beautify                20.12   33.75      180  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  remark (CommonMark)                      Parse + print beautify        79.60     125      142  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  Lezer (CommonMark)                       Parse                          5.27    6.83       60  -                                                      -  own dialect/tree
  markdown-exit (CommonMark)               Parse                          2.93    3.68       52  -                                                      -  own dialect/tree
  ProseMirror (CommonMark)                 Parse                          7.07    7.77       62  -                                                      -  own dialect/tree
  ProseMirror (CommonMark)                 Print beautify                0.984    1.01       67  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  ProseMirror (CommonMark)                 Parse + print beautify         7.27    9.19       62  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  ironmark block AST (CommonMark)          Parse                         0.872    1.08       51  -                                                      -  own dialect/tree
  ironmark block AST (CommonMark)          Print beautify                0.626   0.658       57  14.5 KB / 0.6 KB / 0.3 KB / 0.4 KB                     -  $.children[2].children[0].children[0].value: "A quoted paragraph." !== "A quoted paragraph.\nAnother paragraph with & and *literal stars*."
  ironmark block AST (CommonMark)          Parse + print beautify         1.34    1.49       57  14.5 KB / 0.6 KB / 0.3 KB / 0.4 KB                     -  $.children[2].children[0].children[0].value: "A quoted paragraph." !== "A quoted paragraph.\nAnother paragraph with & and *literal stars*."
  commonmark.js (CommonMark)               Parse                          2.07    2.08       52  -                                                      -  own dialect/tree
  Markdoc (CommonMark)                     Parse                         10.84   11.94       75  -                                                      -  own dialect/tree
  markdown-it (CommonMark)                 Parse                          5.94    6.56       53  -                                                      -  own dialect/tree
  mdast-util-to-markdown (CommonMark)      Print beautify                29.92   46.41      147  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  mdast-util-to-markdown (CommonMark)      Parse + print beautify        76.74     132      185  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -

GFM release notes [gfm] — 6.7 KB (0.5 KB gzip, 0.3 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack (GFM)                            Parse                          6.78    6.79       49  -                                                      -  -
  webpack (GFM)                            Print beautify                 1.60    1.63       53  6.7 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  webpack (GFM)                            Parse + print beautify         1.95    8.97       57  6.7 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  mdast-util-from-markdown (GFM)           Parse                         46.18   62.11      123  -                                                      -  -
  micromark (GFM)                          Parse                         23.74   30.11      129  -                                                      -  own dialect/tree
  remark (GFM)                             Parse                         45.77   75.67      138  -                                                      -  reference
  remark (GFM)                             Print beautify                12.43   13.41      136  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  remark (GFM)                             Parse + print beautify        69.47     112      131  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  textlint (GFM)                           Parse                         0.842    1.62       54  -                                                      -  own dialect/tree
  marked (GFM)                             Parse                          1.40    1.41       47  -                                                      -  own dialect/tree
  mdast-util-to-markdown (GFM)             Print beautify                 7.26    7.58      154  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  mdast-util-to-markdown (GFM)             Parse + print beautify        50.34   69.39      124  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  dprint (GFM)                             Parse + print beautify         2.30   12.35       56  7.1 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  prettier (GFM)                           Parse + print beautify        64.28     110      129  7.1 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
```

`Wall ms` and `CPU ms` are best-of-three measurements after warm-up. Times below 1 ms show three decimal places; `<res` means the counter reported no measurable delta. `Peak MB` includes loaded modules and AST preparation. `2nd` reports changes on a second print. A `-` under agreement or differences means no difference was found. Other parse-tree shapes are reported as `own dialect/tree`.

Ironmark's block-AST printer changed the two quoted paragraphs in the CommonMark guide into one paragraph. Both printer and combined rows report this difference.

An earlier complete six-input run on base `963b01757` also found that dprint reformatted embedded HTML in the marked and Prettier READMEs. The structural check recorded those raw HTML spelling changes. That run reported parser differences against remark on webpack's README (a table cell containing `Assets`) and Prettier's README (an HTML comment followed immediately by a code fence). The webpack README's printed output also differed under remark. Those findings belong to the earlier capture; webpack's own meaning check alone does not establish agreement with another parser.

Markdown has no minifier yet. This comparison prints Markdown back to Markdown; it does not benchmark HTML rendering.
