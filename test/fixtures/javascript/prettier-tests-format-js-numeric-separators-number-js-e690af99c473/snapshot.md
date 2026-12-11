## tokenizes: tokens

```
comment[0,44|2,44|0,2]// name[46,47] =[48,49] num[50,56]=900000000000 ;[56,57] name[58,59] =[60,61] num[62,68]=9.11 ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="script"
  body[0]: ExpressionStatement[46,57]
    expression: AssignmentExpression[46,56] operator="="
      left: Identifier[46,47] name="a"
      right: Literal[50,56] value=900000000000 raw="09e1_1"
  body[1]: ExpressionStatement[58,69]
    expression: AssignmentExpression[58,68] operator="="
      left: Identifier[58,59] name="a"
      right: Literal[62,68] value=9.11 raw="09.1_1"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (3:4)
```
