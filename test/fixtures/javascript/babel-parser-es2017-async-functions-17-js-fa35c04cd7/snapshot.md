## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] name[5,10] name[11,18] =>[19,21] name[22,27] name[28,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: CallExpression[0,36]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: ArrowFunctionExpression[5,35] expression async
        params: Identifier[11,18] name="promise"
        body: AwaitExpression[22,35]
          argument: Identifier[28,35] name="promise"
```

## prints {"mode":"beautify"}: code

```
f(a, async (promise) => await promise);
```

## prints {"mode":"minify"}: code

```
f(a,async promise=>await promise);
```

## prints {"mode":"copy"}: code

```
f(a, async promise => await promise)
```
