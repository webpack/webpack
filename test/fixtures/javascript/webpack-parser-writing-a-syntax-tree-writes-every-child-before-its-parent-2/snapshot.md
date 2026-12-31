## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[12,13] name[14,16] name[17,18] }[19,20] name[21,25] string[26,29|27,28]="i" ;[29,30] ([31,32] {[32,33] name[34,35] :[35,36] num[37,38] ,[38,39] name[40,41] }[42,43] )[43,44] ;[44,45] switch[46,52] ([53,54] name[54,55] )[55,56] {[57,58] case[59,63] num[64,65] :[65,66] name[67,68] ;[68,69] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="f"
    specifiers[1]: ImportSpecifier[12,18]
      imported: Identifier[12,13] name="g"
      local: Identifier[17,18] name="h"
    source: Literal[26,29] value="i" raw="\"i\""
  body[1]: ExpressionStatement[31,45]
    expression: ObjectExpression[32,43]
      properties[0]: Property[34,38] kind="init"
        key: Identifier[34,35] name="j"
        value: Literal[37,38] value=1 raw="1"
      properties[1]: Property[40,41] shorthand kind="init"
        key: Identifier[40,41] name="k"
        value: Identifier[40,41] name="k"
  body[2]: SwitchStatement[46,71]
    discriminant: Identifier[54,55] name="l"
    cases: SwitchCase[59,69]
      test: Literal[64,65] value=1 raw="1"
      consequent: ExpressionStatement[67,69]
        expression: Identifier[67,68] name="m"
```

## prints {"mode":"beautify"}: code

```
import f, { g as h } from "i";
({ j: 1, k: k });
switch (l) {
  case 1:
    m;
}
```

## prints {"mode":"minify"}: code

```
import f,{g as h}from"i";({j:1,k:k});switch(l){case 1:m}
```

## prints {"mode":"copy"}: code

```
import f, { g as h } from "i"; ({ j: 1, k }); switch (l) { case 1: m; }
```
