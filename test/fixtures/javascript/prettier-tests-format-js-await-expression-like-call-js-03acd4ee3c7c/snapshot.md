## tokenizes: tokens

```
name[0,5] ([6,7] num[7,8] )[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AwaitExpression[0,9]
      argument: Literal[7,8] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
await 1;
```

## prints {"mode":"copy"}: code

```
await (1)

```
