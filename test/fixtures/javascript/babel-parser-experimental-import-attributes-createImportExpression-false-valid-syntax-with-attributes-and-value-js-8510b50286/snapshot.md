## tokenizes: tokens

```
import[0,6] string[7,10|8,9]="x" with[11,15] {[16,17] name[18,22] :[22,23] string[24,30|25,29]="json" }[31,32] [[33,34] num[34,35] ][35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ImportDeclaration[0,32]
    source: Literal[7,10] value="x" raw="\"x\""
    attributes: ImportAttribute[18,30]
      key: Identifier[18,22] name="type"
      value: Literal[24,30] value="json" raw="\"json\""
  body[1]: ExpressionStatement[33,36]
    expression: ArrayExpression[33,36]
      elements: Literal[34,35] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
import "x" with { type: "json" };
[0];
```

## prints {"mode":"minify"}: code

```
import"x"with{type:"json"};[0];
```

## prints {"mode":"copy"}: code

```
import "x" with { type: "json" }
[0]

```
