# Shared comparison output

Captured from the real comparison entry points on Node.js 24.22.3, Linux, using commit `f637032c2` plus the webpack-first ordering and timing precision changes. These selected rows show the shared table layout. Measurements are best-of-three after warm-up and vary by machine and load.

Webpack appears first, followed by its variants. Unsupported operations are omitted. PostCSS demonstrates source-preserving copy printing. Peak MB includes AST preparation. Times below 1 ms show three decimal places; `<res` means the counter reported no measurable delta.

## CSS

```sh
FIXTURE="normalize.css 8" yarn benchmark:css-tools
```

```text
normalize.css 8 — 6.0 KB (1.7 KB gzip, 1.4 KB brotli, 1.7 KB zstd), 0 classes
  Parser reference: css-tree
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                         0.282   0.308       44  -                                                      -  yes
  webpack                                  Print beautify                0.525    1.60       56  2.2 KB / 0.8 KB / 0.6 KB / 0.8 KB                      -  -
  webpack                                  Parse + print beautify        0.910   0.917       55  2.2 KB / 0.8 KB / 0.6 KB / 0.8 KB                      -  -
  webpack                                  Parse + print minify           2.13    2.38       61  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  webpack printer                          Print minify                   3.81   12.08       58  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  webpack printer                          Parse + print minify           1.60    2.95       58  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  postcss                                  Parse                         0.566   0.573       51  -                                                      -  yes
  postcss                                  Print copy                    0.101   0.111       54  6.0 KB / 1.7 KB / 1.4 KB / 1.7 KB                      -  -
  postcss                                  Parse + print copy            0.688   0.695       54  6.0 KB / 1.7 KB / 1.4 KB / 1.7 KB                      -  -
```

## JavaScript

```sh
FIXTURE="Preact 11 (ESM)" yarn benchmark:js-tools
```

```text
Preact 11 (ESM) — 11.7 KB (4.9 KB gzip, 4.4 KB brotli, 4.8 KB zstd), module, 103 property names
  Parser reference: acorn
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                          1.64    1.70       55  -                                                      -  no — : acorn object:[object Object], tool number:5000
  webpack                                  Parse + print minify            129     299       90  11.6 KB / 4.8 KB / 4.4 KB / 4.7 KB                 moved  -
  webpack printer (format only)            Print beautify                23.87   38.24      144  18.2 KB / 5.9 KB / 5.3 KB / 5.7 KB                     -  -
  webpack printer (format only)            Print minify                   5.04   25.08       86  11.7 KB / 4.8 KB / 4.4 KB / 4.7 KB                     -  -
  webpack printer (format only)            Parse + print beautify        61.46     123      103  18.2 KB / 5.9 KB / 5.3 KB / 5.7 KB                     -  -
  webpack printer (format only)            Parse + print minify          10.50   21.07       69  11.7 KB / 4.8 KB / 4.4 KB / 4.7 KB                     -  -
```

## HTML

```sh
FIXTURE="App shell (inline critical CSS)" yarn benchmark:html-tools
```

```text
App shell (inline critical CSS) — 1.0 KB (0.6 KB gzip, 0.4 KB brotli, 0.6 KB zstd), 16 tags
  Parser reference: parse5
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                         0.229   0.232       47  -                                                      -  yes
  webpack                                  Print beautify                0.628   0.890       49  1.0 KB / 0.6 KB / 0.4 KB / 0.6 KB                      -  -
  webpack                                  Parse + print beautify         1.44    3.75       49  1.0 KB / 0.6 KB / 0.4 KB / 0.6 KB                      -  -
  webpack                                  Parse + print minify           3.53    7.51       61  0.8 KB / 0.5 KB / 0.3 KB / 0.5 KB                      -  -
  webpack printer                          Print minify                  0.680   0.695       49  0.9 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack printer                          Parse + print minify          0.607   0.697       47  0.9 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
```

## XML

```sh
FIXTURE="Maven POM" yarn benchmark:xml-tools
```

```text
Maven POM — 1.0 KB (0.5 KB gzip, 0.4 KB brotli, 0.5 KB zstd), 22 elements
  Parser reference: @rgrove/parse-xml
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                         0.127   0.145       44  -                                                      -  yes
  webpack                                  Print beautify                0.339    1.12       45  1.0 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Parse + print beautify        0.251   0.256       45  1.0 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Parse + print minify          0.292   0.297       45  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
  webpack printer                          Print minify                  0.379   0.387       46  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
  webpack printer                          Parse + print minify          0.328   0.333       45  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
```

## Markdown

```sh
FIXTURE="CommonMark guide" yarn benchmark:markdown-tools
```

```text
CommonMark guide [commonmark] — 14.7 KB (0.6 KB gzip, 0.4 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack (CommonMark)                     Parse                          3.88    8.81       55  -                                                      -  -
  webpack (CommonMark)                     Print beautify                 1.15    1.19       62  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Parse + print beautify         4.09    4.21       56  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
```

The JavaScript agreement diagnostic compares a numeric node handle to acorn's object AST; that adapter needs review before drawing a parser-conformance conclusion. Error and difference checks remain visible in every table.
