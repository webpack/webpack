## tokenizes: tokens

```
name[0,5] num[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AwaitExpression[0,7]
      argument: Literal[6,7] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
await 0;
```
