## tokenizes: tokens

```
name[0,4] ([4,5] name[6,11] name[12,21] ([21,22] )[22,23] )[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: CallExpression[0,25]
      callee: Identifier[0,4] name="call"
      arguments: AwaitExpression[6,23]
        argument: CallExpression[12,23]
          callee: Identifier[12,21] name="something"
```

## prints {"mode":"beautify"}: code

```
call(await something());
```

## prints {"mode":"copy"}: code

```
call(
await something()
)

```
