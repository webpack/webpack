## tokenizes: tokens

```
name[0,9] ++/--[9,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="script"
  body: ExpressionStatement[0,11]
    expression: UpdateExpression[0,11] operator="--"
      argument: Identifier[0,9] name="arguments"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to arguments in strict mode (1:0)
```
