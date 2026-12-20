# css-tree CSS inputs

The `css-tree-*` fixtures are the distinct inputs of
[css-tree](https://github.com/csstree/csstree)'s `fixtures/` at commit
`f8980154f79110833bf56c391cd45fe5f9205752`. An input css-tree parses as part of a stylesheet (a selector,
a value, a declaration, a media query, an at-rule prelude or a block) is
wrapped into one, as `tooling/import-css-fixtures.js` shows; values from
`definition-syntax-match` become a declaration's. Value definition grammars
are not CSS and are left out.

The upstream MIT license is in `LICENSE`.
Copied by `tooling/import-css-fixtures.js`.
