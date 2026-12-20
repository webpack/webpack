## tokenizes: tokens

```
name[0,4] =[5,6] num[7,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,4] name="eval"
      right: Literal[7,9] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to eval in strict mode (1:0)
```
