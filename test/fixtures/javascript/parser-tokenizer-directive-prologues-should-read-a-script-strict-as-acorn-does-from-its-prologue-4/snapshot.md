## tokenizes: tokens

```
string[0,12|1,11]="use strict" in[13,15] num[16,19]=8 end=19
```

## parses: tree

```
Program[0,19] sourceType="script"
  body: ExpressionStatement[0,19]
    expression: BinaryExpression[0,19] operator="in"
      left: Literal[0,12] value="use strict" raw="\"use strict\""
      right: Literal[16,19] value=8 raw="010"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (3:0)
```
