## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="m" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" }[38,39] ;[39,40] name[41,42] ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ImportDeclaration[0,40]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="m" raw="'m'"
    attributes: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="'json'"
  body[1]: ExpressionStatement[41,43]
    expression: Identifier[41,42] name="x"
```

## prints {"mode":"beautify"}: code

```
import x from "m" with { type: "json" };
x;
```

## prints {"mode":"minify"}: code

```
import x from"m"with{type:"json"};x;
```

## prints {"mode":"copy"}: code

```
import x from 'm' with { type: 'json' }; x;
```
