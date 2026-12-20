## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" instanceof[28,38] name[39,40] ;[40,41] num[42,45]=8 }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="script"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,47]
      body[0]: ExpressionStatement[15,41]
        expression: BinaryExpression[15,40] operator="instanceof"
          left: Literal[15,27] value="use strict" raw="'use strict'"
          right: Identifier[39,40] name="x"
      body[1]: ExpressionStatement[42,45]
        expression: Literal[42,45] value=8 raw="010"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (2:14)
```
