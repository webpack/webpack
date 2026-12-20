## tokenizes: tokens

```
string[0,3|1,2]="a" ;[3,4] string[5,17|6,16]="use strict" ==/!=/===/!==[18,20] num[21,22] ;[22,23] num[24,27]=8 end=27
```

## parses: tree

```
Program[0,27] sourceType="script"
  body[0]: ExpressionStatement[0,4] directive="a"
    expression: Literal[0,3] value="a" raw="\"a\""
  body[1]: ExpressionStatement[5,23]
    expression: BinaryExpression[5,22] operator="!="
      left: Literal[5,17] value="use strict" raw="\"use strict\""
      right: Literal[21,22] value=1 raw="1"
  body[2]: ExpressionStatement[24,27]
    expression: Literal[24,27] value=8 raw="010"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (3:6)
```
