An ASCII sheet whose `data:` URL a renderer answers with a non-ASCII character, so the output needs `@charset`.

An ASCII answer still needs no `@charset`.

The build in `test/configCases/css/minify-css/css-minify-embedded-sources/` tests this; here the sheet is held to the syntax invariants.
