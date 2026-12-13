# Shared comparison output

Captured from the real comparison entry points on Node.js 24.22.3, Linux, using commit `0aab3eec0` plus the native copy adapters. These selected rows show the shared table layout. Measurements are best-of-three after warm-up and vary by machine and load.

Webpack appears first, followed by its variants. Unsupported operations are omitted. Webpack now includes both copy operations for every language. PostCSS also supports copy printing. Copy output preserves the input byte for byte. Peak MB includes AST preparation. Times below 1 ms show three decimal places; `<res` means the counter reported no measurable delta.

## CSS

```sh
FIXTURE="normalize.css 8" yarn benchmark:css-tools
```

```text
normalize.css 8 — 6.0 KB (1.7 KB gzip, 1.4 KB brotli, 1.7 KB zstd), 0 classes
  Parser reference: css-tree
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                         0.228   0.233       44  -                                                      -  yes
  webpack                                  Print copy                    0.065   0.112       43  6.0 KB / 1.7 KB / 1.4 KB / 1.7 KB                      -  -
  webpack                                  Print beautify                0.568   0.686       56  2.2 KB / 0.8 KB / 0.6 KB / 0.8 KB                      -  -
  webpack                                  Parse + print copy            0.202   0.206       45  6.0 KB / 1.7 KB / 1.4 KB / 1.7 KB                      -  -
  webpack                                  Parse + print beautify        0.731   0.737       59  2.2 KB / 0.8 KB / 0.6 KB / 0.8 KB                      -  -
  webpack                                  Parse + print minify           1.61    4.81       60  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  webpack printer                          Print minify                   1.29    1.30       59  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  webpack printer                          Parse + print minify           1.52    1.60       59  1.8 KB / 0.7 KB / 0.6 KB / 0.8 KB                      -  -
  postcss                                  Parse                         0.491   0.603       52  -                                                      -  yes
  postcss                                  Print copy                    0.092   0.102       53  6.0 KB / 1.7 KB / 1.4 KB / 1.7 KB                      -  -
  postcss                                  Parse + print copy            0.543   0.548       54  6.0 KB / 1.7 KB / 1.4 KB / 1.7 KB                      -  -
```

## JavaScript

```sh
FIXTURE="Preact 11 (ESM)" yarn benchmark:js-tools
```

```text
Preact 11 (ESM) — 11.7 KB (4.9 KB gzip, 4.4 KB brotli, 4.8 KB zstd), module, 103 property names
  Parser reference: acorn
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                          3.91   11.62       52  -                                                      -  no — : acorn object:[object Object], tool number:5000
  webpack                                  Print copy                    0.411   0.421       70  11.7 KB / 4.9 KB / 4.4 KB / 4.8 KB                     -  -
  webpack                                  Parse + print copy             3.53    8.26       59  11.7 KB / 4.9 KB / 4.4 KB / 4.8 KB                     -  -
  webpack                                  Parse + print minify          56.57     145       93  11.6 KB / 4.8 KB / 4.4 KB / 4.7 KB                 moved  -
  webpack printer (format only)            Print beautify                22.73   31.14      128  18.2 KB / 5.9 KB / 5.3 KB / 5.7 KB                     -  -
  webpack printer (format only)            Print minify                   6.42   10.23       67  11.7 KB / 4.8 KB / 4.4 KB / 4.7 KB                     -  -
  webpack printer (format only)            Parse + print beautify        27.30   33.92      141  18.2 KB / 5.9 KB / 5.3 KB / 5.7 KB                     -  -
  webpack printer (format only)            Parse + print minify           8.09   15.52       71  11.7 KB / 4.8 KB / 4.4 KB / 4.7 KB                     -  -
```

## HTML

```sh
FIXTURE="App shell (inline critical CSS)" yarn benchmark:html-tools
```

```text
App shell (inline critical CSS) — 1.0 KB (0.6 KB gzip, 0.4 KB brotli, 0.6 KB zstd), 16 tags
  Parser reference: parse5
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                         0.234   0.297       48  -                                                      -  yes
  webpack                                  Print copy                    0.211   0.223       48  1.0 KB / 0.6 KB / 0.4 KB / 0.6 KB                      -  -
  webpack                                  Print beautify                0.313   0.343       49  1.0 KB / 0.6 KB / 0.4 KB / 0.6 KB                      -  -
  webpack                                  Parse + print copy            0.218   0.383       47  1.0 KB / 0.6 KB / 0.4 KB / 0.6 KB                      -  -
  webpack                                  Parse + print beautify        0.493   0.606       49  1.0 KB / 0.6 KB / 0.4 KB / 0.6 KB                      -  -
  webpack                                  Parse + print minify           1.47    1.55       61  0.8 KB / 0.5 KB / 0.3 KB / 0.5 KB                      -  -
  webpack printer                          Print minify                  0.677   0.692       49  0.9 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack printer                          Parse + print minify          0.842   0.941       49  0.9 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
```

## XML

```sh
FIXTURE="Maven POM" yarn benchmark:xml-tools
```

```text
Maven POM — 1.0 KB (0.5 KB gzip, 0.4 KB brotli, 0.5 KB zstd), 22 elements
  Parser reference: @rgrove/parse-xml
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack                                  Parse                         0.163   0.376       44  -                                                      -  yes
  webpack                                  Print copy                    0.135   0.143       45  1.0 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Print beautify                0.485   0.615       45  1.0 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Parse + print copy            0.153   0.156       44  1.0 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Parse + print beautify        0.479   0.488       45  1.0 KB / 0.5 KB / 0.4 KB / 0.5 KB                      -  -
  webpack                                  Parse + print minify          0.581   0.590       46  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
  webpack printer                          Print minify                  0.500   0.672       46  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
  webpack printer                          Parse + print minify          0.337   0.342       45  1.0 KB / 0.4 KB / 0.4 KB / 0.4 KB                      -  -
```

## Markdown

```sh
FIXTURE="CommonMark guide" yarn benchmark:markdown-tools
```

```text
CommonMark guide [commonmark] — 14.7 KB (0.6 KB gzip, 0.4 KB brotli, 0.4 KB zstd)
  Parser reference: remark
  Tool                                     Operation                   Wall ms  CPU ms  Peak MB  Raw / gzip / brotli / zstd                           2nd  Checks
  webpack (CommonMark)                     Parse                          3.45   12.02       55  -                                                      -  -
  webpack (CommonMark)                     Print copy                    0.058   0.066       57  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Print beautify                0.728   0.739       60  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Parse + print copy             1.79    4.04       60  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
  webpack (CommonMark)                     Parse + print beautify         3.49    7.75       56  14.7 KB / 0.6 KB / 0.4 KB / 0.4 KB                     -  -
```

The JavaScript agreement diagnostic compares a numeric node handle to acorn's object AST; that adapter needs review before drawing a parser-conformance conclusion. Error and difference checks remain visible in every table.
