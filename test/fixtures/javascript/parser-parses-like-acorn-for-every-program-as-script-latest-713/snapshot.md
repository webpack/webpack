## tokenizes: tokens

```
name[0,1] =[2,3] string[4,10|5,9]="?7" ;[10,11] name[12,13] =[14,15] string[16,22|17,21]=" 0" ;[22,23] name[24,25] =[26,27] string[28,34|29,33]="ÿ" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="script"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,10] value="?7" raw="'\\777'"
  body[1]: ExpressionStatement[12,23]
    expression: AssignmentExpression[12,22] operator="="
      left: Identifier[12,13] name="x"
      right: Literal[16,22] value=" 0" raw="'\\400'"
  body[2]: ExpressionStatement[24,35]
    expression: AssignmentExpression[24,34] operator="="
      left: Identifier[24,25] name="x"
      right: Literal[28,34] value="ÿ" raw="'\\377'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:5)
```
