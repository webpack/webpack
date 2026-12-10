## tokenizes: tokens

```
name[0,1] =[2,3] string[4,8|5,7]="\u0007" ;[8,9] name[10,11] =[12,13] string[14,19|15,18]="?" ;[19,20] name[21,22] =[23,24] string[25,31|26,30]="\u00008a" ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="script"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] value="\u0007" raw="'\\7'"
  body[1]: ExpressionStatement[10,20]
    expression: AssignmentExpression[10,19] operator="="
      left: Identifier[10,11] name="x"
      right: Literal[14,19] value="?" raw="'\\77'"
  body[2]: ExpressionStatement[21,32]
    expression: AssignmentExpression[21,31] operator="="
      left: Identifier[21,22] name="x"
      right: Literal[25,31] value="\u00008a" raw="'\\08a'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:5)
```
