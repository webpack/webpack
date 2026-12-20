The sheet ends inside a string. The minimizer appends a banner comment to the output, so the string is closed and the banner stays a comment.

With no banner to follow, the custom property stays open as the engine keeps it.

The build in `test/configCases/css/minify-css/css-minify-extract-comments/` tests this; here the sheet is held to the syntax invariants.
