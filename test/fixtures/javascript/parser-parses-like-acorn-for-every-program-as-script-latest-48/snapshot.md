## tokenizes: tokens

```
name[0,1] =[2,3] string[4,8|5,7]="\u0001" ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] value="\u0001" raw="'\\1'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:5)
```
