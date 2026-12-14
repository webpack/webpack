## tokenizes: tokens

```
string[0,4|1,3]="8" ;[4,5] string[6,18|7,17]="use strict" +/-[19,20] num[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="script"
  body[0]: ExpressionStatement[0,5] directive="\\8"
    expression: Literal[0,4] value="8" raw="\"\\8\""
  body[1]: ExpressionStatement[6,22]
    expression: BinaryExpression[6,21] operator="-"
      left: Literal[6,18] value="use strict" raw="\"use strict\""
      right: Literal[20,21] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid escape sequence (1:2)
```
