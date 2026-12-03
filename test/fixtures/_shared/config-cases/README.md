# Config-case syntax inputs

`sources.json` maps the HTML and CSS files the browser equivalence suite
previously read from config cases to fixtures with the same input string.
Identical inputs share a fixture.

The old suite decoded UTF-16 little-endian files with a byte order mark and
read other files as UTF-8. The copied fixtures keep those decoded strings.
The config cases remain in place for their integration tests.
