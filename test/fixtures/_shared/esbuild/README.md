# esbuild syntax inputs

The TypeScript `esbuild-*` fixtures include inputs from
[`internal/js_parser/ts_parser_test.go`](https://github.com/evanw/esbuild/blob/f6058f8364fe7ab91ca57a83e02577ed74c9cae4/internal/js_parser/ts_parser_test.go)
at commit `f6058f8364fe7ab91ca57a83e02577ed74c9cae4`.
The comparison, adjacent type argument, class and async fixtures use cases
from `TestTSTypes`, `TestTSOptionalChain`, `TestTSClass` and `TestTSArrow`.
Some inputs are combined with semicolons, renamed, or include extra controls.
The upstream MIT license is in `LICENSE`.

The JavaScript array fixture contains the ten `expectPrinted` inputs from
[`TestArrays`](https://github.com/evanw/esbuild/blob/f6058f8364fe7ab91ca57a83e02577ed74c9cae4/internal/js_parser/js_parser_test.go),
combined with semicolons. The CSS scope fixtures contain all eleven
`expectPrinted` inputs from
[`TestAtScope`](https://github.com/evanw/esbuild/blob/f6058f8364fe7ab91ca57a83e02577ed74c9cae4/internal/css_parser/css_parser_test.go);
the first nine are combined, and the two unclosed inputs are separate.
