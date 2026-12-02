The `scour-*` fixtures are Scour's 137 SVG unit test inputs from
[`0609c596766ec98e4e2092b49bd03b802702ba1a`](https://github.com/scour-project/scour/tree/0609c596766ec98e4e2092b49bd03b802702ba1a/unittests).
The directory names use kebab case; `index.xml` retains each source unchanged.
The ISO-8859-15 input keeps its original bytes in `source.bin`; `index.xml` is
the same document decoded to UTF-8 for the string-based parser. An integration
case checks that XML minimization leaves the original bytes unchanged.

Each input is compared in a browser with the default, embedded-source and SVG
optimization presets.

The three raster assets are copied here for the inputs that reference them.
The browser comparison loads SVGs as data URLs, so it cannot load these external
images. `svg-scour-embedded-rasters` embeds them for a separate rendering check.
Scour's Apache-2.0 license is in `LICENSE`.
