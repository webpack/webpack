## tokenizes: tokens

```
name[0,1] =[2,3] string[4,9|5,8]="\u00009" end=9
```

## parses: tree

```
Program[0,9] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,9] value="\u00009" raw="'\\09'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:5)
```
