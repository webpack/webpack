## tokenizes: tokens

```
export[0,6] {[7,8] string[9,18|10,17]="default" name[19,21] name[22,23] }[24,25] name[26,30] string[31,36|32,35]="foo" with[37,41] {[42,43] name[44,48] :[48,49] string[50,56|51,55]="json" }[57,58] [[59,60] num[60,61] ][61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExportNamedDeclaration[0,58]
    specifiers: ExportSpecifier[9,23]
      local: Literal[9,18] value="default" raw="\"default\""
      exported: Identifier[22,23] name="x"
    source: Literal[31,36] value="foo" raw="\"foo\""
    attributes: ImportAttribute[44,56]
      key: Identifier[44,48] name="type"
      value: Literal[50,56] value="json" raw="\"json\""
  body[1]: ExpressionStatement[59,62]
    expression: ArrayExpression[59,62]
      elements: Literal[60,61] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
export { "default" as x } from "foo" with { type: "json" };
[0];
```

## prints {"mode":"minify"}: code

```
export{"default"as x}from"foo"with{type:"json"};[0];
```

## prints {"mode":"copy"}: code

```
export { "default" as x } from "foo" with { type: "json" }
[0]

```
