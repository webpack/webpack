# Markdown comparison example

Captured on Node.js 24.22.3, Linux, from commit `0aab3eec0` plus the native copy adapters. Timings vary by machine and load.

Run the same inputs with:

```sh
FIXTURE="CommonMark guide" yarn benchmark:markdown-tools
FIXTURE="GFM release notes" yarn benchmark:markdown-tools
```

Both selected runs reported zero webpack meaning or idempotence findings. Webpack's copy rows preserve the input byte for byte. These excerpts include every applicable tool and operation for the CommonMark and GFM samples:

```text
CommonMark guide [commonmark] — 14.7 KB (0.6 KB gzip, 0.4 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack (CommonMark)                     Parse                          3.45   12.02       55  -                                                      -  -
  webpack (CommonMark)                     Print copy                    0.058   0.066       57  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Print beautify                0.728   0.739       60  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Parse + print copy             1.79    4.04       60  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Parse + print beautify         3.49    7.75       56  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  mdast-util-from-markdown (CommonMark)    Parse                         28.36   39.85      234  -                                                      -  -
  micromark (CommonMark)                   Parse                         31.10   60.45      236  -                                                      -  own dialect/tree
  remark (CommonMark)                      Parse                         25.09   43.45      233  -                                                      -  reference
  remark (CommonMark)                      Print beautify                15.87   27.89      219  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  remark (CommonMark)                      Parse + print beautify        45.46   78.36      234  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  Lezer (CommonMark)                       Parse                          3.16    3.76       61  -                                                      -  own dialect/tree
  markdown-exit (CommonMark)               Parse                          1.46    1.58       57  -                                                      -  own dialect/tree
  ProseMirror (CommonMark)                 Parse                          5.41    5.87       61  -                                                      -  own dialect/tree
  ProseMirror (CommonMark)                 Print beautify                0.931    2.51       65  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  ProseMirror (CommonMark)                 Parse + print beautify         4.95    5.20       63  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  ironmark block AST (CommonMark)          Parse                         0.834   0.958       54  -                                                      -  own dialect/tree
  ironmark block AST (CommonMark)          Print beautify                0.642   0.651       62  14.5 KB / 0.6 KB / 0.3 KB / 0.4 KB                     -  $.children[2].children[0].children[0].value: "A quoted paragraph." !== "A quoted paragraph.\nAnother paragraph with & and *literal stars*."
  ironmark block AST (CommonMark)          Parse + print beautify         1.08    1.25       60  14.5 KB / 0.6 KB / 0.3 KB / 0.4 KB                     -  $.children[2].children[0].children[0].value: "A quoted paragraph." !== "A quoted paragraph.\nAnother paragraph with & and *literal stars*."
  commonmark.js (CommonMark)               Parse                          1.62    2.77       54  -                                                      -  own dialect/tree
  Markdoc (CommonMark)                     Parse                          6.57    9.04       74  -                                                      -  own dialect/tree
  markdown-it (CommonMark)                 Parse                          3.21    3.71       52  -                                                      -  own dialect/tree
  mdast-util-to-markdown (CommonMark)      Print beautify                18.00   25.42      235  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  mdast-util-to-markdown (CommonMark)      Parse + print beautify        57.21   83.39      220  14.4 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -

GFM release notes [gfm] — 6.7 KB (0.5 KB gzip, 0.3 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack (GFM)                            Parse                          1.90    5.09       50  -                                                      -  -
  webpack (GFM)                            Print copy                    0.067   0.075       50  6.7 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  webpack (GFM)                            Print beautify                0.403   0.416       52  6.7 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  webpack (GFM)                            Parse + print copy             2.08    5.52       52  6.7 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  webpack (GFM)                            Parse + print beautify         1.78    2.38       60  6.7 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  mdast-util-from-markdown (GFM)           Parse                         24.29   33.39      167  -                                                      -  -
  micromark (GFM)                          Parse                         14.25   18.76      143  -                                                      -  own dialect/tree
  remark (GFM)                             Parse                         19.61   21.99      142  -                                                      -  reference
  remark (GFM)                             Print beautify                 7.50    9.59      175  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  remark (GFM)                             Parse + print beautify        33.20   48.47      148  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  textlint (GFM)                           Parse                         0.814    1.88       54  -                                                      -  own dialect/tree
  marked (GFM)                             Parse                          1.30    1.33       50  -                                                      -  own dialect/tree
  mdast-util-to-markdown (GFM)             Print beautify                 7.89    9.54      142  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  mdast-util-to-markdown (GFM)             Parse + print beautify        39.84   51.32      181  7.2 KB / 0.5 KB / 0.4 KB / 0.4 KB                      -  -
  dprint (GFM)                             Parse + print beautify         1.60    1.61       55  7.1 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
  prettier (GFM)                           Parse + print beautify        39.45   66.22      180  7.1 KB / 0.5 KB / 0.3 KB / 0.4 KB                      -  -
```

`Wall ms` and `CPU ms` are best-of-three measurements after warm-up. Times below 1 ms show three decimal places; `<res` means the counter reported no measurable delta. `Peak MB` includes loaded modules and AST preparation. `2nd` reports changes on a second print. A `-` under agreement or differences means no difference was found. Other parse-tree shapes are reported as `own dialect/tree`.

Ironmark's block-AST printer changed the two quoted paragraphs in the CommonMark guide into one paragraph. Both printer and combined rows report this difference.

An earlier complete six-input run on base `963b01757` also found that dprint reformatted embedded HTML in the marked and Prettier READMEs. The structural check recorded those raw HTML spelling changes. That run reported parser differences against remark on webpack's README (a table cell containing `Assets`) and Prettier's README (an HTML comment followed immediately by a code fence). The webpack README's printed output also differed under remark. Those findings belong to the earlier capture; webpack's own meaning check alone does not establish agreement with another parser.

Markdown has no minifier yet. This comparison prints Markdown back to Markdown; it does not benchmark HTML rendering.
