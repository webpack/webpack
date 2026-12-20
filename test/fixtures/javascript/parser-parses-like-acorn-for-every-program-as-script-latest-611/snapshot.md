## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] ;[5,6] comment[7,18|10,18|7,10]--> name[19,20] =[21,22] num[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body[0]: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,5] value=1 raw="1"
  body[1]: ExpressionStatement[19,25]
    expression: AssignmentExpression[19,24] operator="="
      left: Identifier[19,20] name="y"
      right: Literal[23,24] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:2)
```
