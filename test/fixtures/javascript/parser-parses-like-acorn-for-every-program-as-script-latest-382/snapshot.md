## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] }[29,30] string[31,36|32,35]="\u00008" end=36
```

## parses: tree

```
Program[0,36] sourceType="script"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,30]
      body: ExpressionStatement[15,28] directive="use strict"
        expression: Literal[15,27] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[31,36]
    expression: Literal[31,36] value="\u00008" raw="'\\08'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (2:1)
```
