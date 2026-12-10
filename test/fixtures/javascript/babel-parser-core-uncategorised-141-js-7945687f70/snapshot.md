## tokenizes: tokens

```
++/--[0,2] name[2,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="script"
  body: ExpressionStatement[0,6]
    expression: UpdateExpression[0,6] prefix operator="--"
      argument: Identifier[2,6] name="eval"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to eval in strict mode (1:2)
```
