## tokenizes: tokens

```
string[0,12|1,11]="use strict" instanceof[13,23] name[24,25] ;[25,26] num[27,30]=8 end=30
```

## parses: tree

```
Program[0,30] sourceType="script"
  body[0]: ExpressionStatement[0,26]
    expression: BinaryExpression[0,25] operator="instanceof"
      left: Literal[0,12] value="use strict" raw="'use strict'"
      right: Identifier[24,25] name="x"
  body[1]: ExpressionStatement[27,30]
    expression: Literal[27,30] value=8 raw="010"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (2:14)
```
