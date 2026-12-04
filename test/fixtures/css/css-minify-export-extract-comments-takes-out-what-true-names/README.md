The plugin's default extracts a banner or license, once each, and the pragma stays. Extracting with a condition nothing meets still leaves the rest out.

The build in `test/configCases/css/minify-css/css-minify-extract-comments/` tests this; here the sheet is held to the syntax invariants.
