## tokenizes: tokens

```
name[0,1] =[2,3] num[4,8]=8.5 ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] value=8.5 raw="08.5"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:4)
```
