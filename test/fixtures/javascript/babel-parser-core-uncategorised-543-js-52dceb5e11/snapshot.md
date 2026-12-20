## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] function[9,17] ([18,19] )[19,20] {[21,22] string[25,37|26,36]="use strict" ;[37,38] string[41,53|42,52]="use strict" ;[53,54] }[55,56] ;[56,57] num[59,63]=64 ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="script"
  body[0]: VariableDeclaration[0,57] kind="var"
    declarations: VariableDeclarator[4,56]
      id: Identifier[4,6] name="fn"
      init: FunctionExpression[9,56]
        body: BlockStatement[21,56]
          body[0]: ExpressionStatement[25,38] directive="use strict"
            expression: Literal[25,37] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[41,54] directive="use strict"
            expression: Literal[41,53] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[59,64]
    expression: Literal[59,63] value=64 raw="0100"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (6:0)
```
