## tokenizes: tokens

```
name[0,5] num[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: AwaitExpression[0,7]
      argument: Literal[6,7] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
await 1;
```

## prints {"mode":"copy"}: code

```
await 1

```
