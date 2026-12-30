## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="b" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" }[38,39] ;[39,40] import[41,47] ([47,48] string[48,51|49,50]="c" ,[51,52] {[53,54] }[54,55] )[55,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ImportDeclaration[0,40]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="\"b\""
    attributes: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="\"json\""
  body[1]: ExpressionStatement[41,57]
    expression: ImportExpression[41,56]
      source: Literal[48,51] value="c" raw="\"c\""
      options: ObjectExpression[53,55]
```

## prints {"mode":"beautify"}: code

```
import a from "b" with { type: "json" };
import("c", {});
```

## prints {"mode":"minify"}: code

```
import a from"b"with{type:"json"};import("c",{});
```

## prints {"mode":"copy"}: code

```
import a from "b" with { type: "json" }; import("c", {});

```
