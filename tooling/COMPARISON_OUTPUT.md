# Shared comparison output

Captured from the real comparison entry points on Node.js 24.22.3, Linux, using the local comparison changes over base commit `963b01757`. These selected rows show the approved table layout. Timings are rounded best-of-three measurements after warm-up and vary by machine and load. The full command includes every applicable tool.

Each input has one table grouped by tool, with its operation on every row. PostCSS demonstrates copy printing with original layout and spelling preserved. Unsupported operations are omitted. Peak MB includes parser and preparation memory, even in printer-only rows.

## CSS

```sh
FIXTURE="normalize.css 8" yarn benchmark:css-tools
```

```text
normalize.css 8 — 6.0 KB (1.7 KB gzip, 1.4 KB brotli, 1.7 KB zstd), 0 classes
  Parser reference: css-tree
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack printer                          Print minify                      2       2       58  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  webpack printer                          Parse + print minify              3       4       56  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  webpack                                  Parse                             0       1       44  -                                                      -  yes
  webpack                                  Print beautify                    0       0       54  2.0 KB / 0.8 KB / 0.6 KB / 0.8 KB                      -  -
  webpack                                  Parse + print beautify            1       1       53  2.0 KB / 0.8 KB / 0.6 KB / 0.8 KB                      -  -
  webpack                                  Parse + print minify              4       7       60  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  postcss                                  Parse                             1       1       53  -                                                      -  yes
  postcss                                  Print copy                        0       0       54  6.0 KB / 1.7 KB / 1.4 KB / 1.7 KB                      -  -
  postcss                                  Parse + print copy                1       1       55  6.0 KB / 1.7 KB / 1.4 KB / 1.7 KB                      -  -
```

## JavaScript

```sh
FIXTURE="Preact 11 (ESM)" yarn benchmark:js-tools
```

```text
Preact 11 (ESM) — 11.7 KB (4.9 KB gzip, 4.4 KB brotli, 4.8 KB zstd), module, 103 property names
  Parser reference: acorn
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack printer (format only)            Print beautify                    6      10       68  14.7 KB / 5.3 KB / 4.7 KB / 5.1 KB                     -  -
  webpack printer (format only)            Print minify                      5      13       71  11.7 KB / 4.8 KB / 4.4 KB / 4.7 KB                     -  -
  webpack printer (format only)            Parse + print beautify           10      22       67  14.7 KB / 5.3 KB / 4.7 KB / 5.1 KB                     -  -
  webpack printer (format only)            Parse + print minify              7      14       70  11.7 KB / 4.8 KB / 4.4 KB / 4.7 KB                     -  -
  webpack                                  Parse                             3       3       60  -                                                      -  no — : acorn object:[object Object], tool number:5000
  webpack                                  Parse + print minify             51     133      103  11.6 KB / 4.8 KB / 4.4 KB / 4.7 KB                 moved  -
```

## HTML

```sh
FIXTURE="App shell (inline critical CSS)" yarn benchmark:html-tools
```

```text
App shell (inline critical CSS) — 1.0 KB (0.6 KB gzip, 0.4 KB brotli, 0.6 KB zstd), 16 tags
  Parser reference: parse5
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack printer                          Print minify                      0       0       48  0.9 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack printer                          Parse + print minify              1       1       49  0.9 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Parse                             0       0       46  -                                                      -  yes
  webpack                                  Print beautify                    0       0       49  1.0 KB / 0.6 KB / 0.4 KB / 0.6 KB                      -  -
  webpack                                  Parse + print beautify            1       1       47  1.0 KB / 0.6 KB / 0.4 KB / 0.6 KB                      -  -
  webpack                                  Parse + print minify              3       8       59  0.8 KB / 0.5 KB / 0.3 KB / 0.5 KB                      -  -
```

## XML

```sh
FIXTURE="Maven POM" yarn benchmark:xml-tools
```

```text
Maven POM — 1.0 KB (0.5 KB gzip, 0.4 KB brotli, 0.5 KB zstd), 22 elements
  Parser reference: @rgrove/parse-xml
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                             0       0       44  -                                                      -  yes
  webpack                                  Print beautify                    0       0       45  1.0 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Parse + print beautify            0       0       45  1.0 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Parse + print minify              0       0       45  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
  webpack printer                          Print minify                      0       0       46  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
  webpack printer                          Parse + print minify              0       2       45  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
```

## Markdown

```sh
FIXTURE="CommonMark guide" yarn benchmark:markdown-tools
```

```text
CommonMark guide [commonmark] — 14.7 KB (0.6 KB gzip, 0.4 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack (CommonMark)                     Parse                             1       1       51  -                                                      -  -
  webpack (CommonMark)                     Print beautify                    1       1       55  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Parse + print beautify            3      13       57  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
```

The JavaScript agreement diagnostic shown here compares a numeric node handle to acorn's object AST; that adapter needs review before drawing a parser-conformance conclusion. Error and difference checks remain visible in every table.
