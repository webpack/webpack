## tokenizes: tokens

```
name[0,5] =[6,7] num[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="script"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,5] name="await"
      right: Literal[8,9] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:6)
```
