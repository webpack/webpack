## tokenizes: tokens

```
name[0,1] ([1,2] name[2,7] function[8,16] ([16,17] name[17,24] )[24,25] {[26,27] name[28,33] name[34,41] }[42,43] )[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: CallExpression[0,44]
      callee: Identifier[0,1] name="f"
      arguments: FunctionExpression[2,43] async
        params: Identifier[17,24] name="promise"
        body: BlockStatement[26,43]
          body: ExpressionStatement[28,41]
            expression: AwaitExpression[28,41]
              argument: Identifier[34,41] name="promise"
```

## prints {"mode":"beautify"}: code

```
f(
  async function(promise) {
    await promise;
  }
);
```

## prints {"mode":"minify"}: code

```
f(async function(promise){await promise});
```

## prints {"mode":"copy"}: code

```
f(async function(promise) { await promise })
```
