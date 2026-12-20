## tokenizes: tokens

```
name[0,5] name[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: AwaitExpression[0,7]
      argument: Identifier[6,7] name="a"
```

## prints {"mode":"beautify"}: code

```
await a;
```

## prints {"mode":"copy"}: code

```
await a
```
