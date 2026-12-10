## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] }[9,10] num[11,13]=5 function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] string[30,42|31,41]="use strict" }[43,44] num[45,47]=5 end=48
```

## parses: tree

```
Program[0,48] sourceType="script"
  body[0]: ClassDeclaration[0,10]
    id: Identifier[6,7] name="X"
    body: ClassBody[8,10]
  body[1]: ExpressionStatement[11,13]
    expression: Literal[11,13] value=5 raw="05"
  body[2]: FunctionDeclaration[15,44]
    id: Identifier[24,25] name="x"
    body: BlockStatement[28,44]
      body: ExpressionStatement[30,42] directive="use strict"
        expression: Literal[30,42] value="use strict" raw="'use strict'"
  body[3]: ExpressionStatement[45,47]
    expression: Literal[45,47] value=5 raw="05"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (2:0)
```
