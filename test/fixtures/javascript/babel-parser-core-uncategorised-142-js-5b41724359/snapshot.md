## tokenizes: tokens

```
++/--[0,2] name[2,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="script"
  body: ExpressionStatement[0,11]
    expression: UpdateExpression[0,11] prefix operator="++"
      argument: Identifier[2,11] name="arguments"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to arguments in strict mode (1:2)
```
