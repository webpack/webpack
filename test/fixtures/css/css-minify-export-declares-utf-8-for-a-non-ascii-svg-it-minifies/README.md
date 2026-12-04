The minified SVG keeps its non-ASCII character, which is only known once the asynchronous renderer answers, so `@charset` stays.

The build in `test/configCases/css/minify-css/css-minify-embedded-sources/` tests this; here the sheet is held to the syntax invariants.
