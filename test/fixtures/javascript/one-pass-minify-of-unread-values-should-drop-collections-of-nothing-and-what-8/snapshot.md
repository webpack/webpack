## tokenizes: tokens

```
name[0,3] ([3,4] null[4,8] )[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: CallExpression[0,9]
      callee: Identifier[0,3] name="Set"
      arguments: Literal[4,8] raw="null"
```

## prints {"mode":"beautify"}: code

```
Set(null);
```

## prints {"mode":"copy"}: code

```
Set(null)
```
