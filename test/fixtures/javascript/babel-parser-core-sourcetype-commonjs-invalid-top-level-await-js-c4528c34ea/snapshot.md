## tokenizes: tokens

```
name[0,5] name[6,13] .[13,14] name[14,21] ([21,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: AwaitExpression[0,23]
      argument: CallExpression[6,23]
        callee: MemberExpression[6,21]
          object: Identifier[6,13] name="Promise"
          property: Identifier[14,21] name="resolve"
```

## prints {"mode":"beautify"}: code

```
await Promise.resolve();
```

## prints {"mode":"copy"}: code

```
await Promise.resolve();

```
