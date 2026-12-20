## tokenizes: tokens

```
name[0,5] name[6,15] ([15,16] )[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AwaitExpression[0,17]
      argument: CallExpression[6,17]
        callee: Identifier[6,15] name="something"
```

## prints {"mode":"beautify"}: code

```
await something();
```

## prints {"mode":"copy"}: code

```
await something();

```
