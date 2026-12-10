## tokenizes: tokens

```
name[0,1] =[2,3] string[4,8|5,7]="9" end=8
```

## parses: tree

```
Program[0,8] sourceType="script"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] value="9" raw="'\\9'"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid escape sequence (1:6)
```
