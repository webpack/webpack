## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] name[22,27] *[27,28] name[29,30] ;[30,31] }[32,33] )[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: FunctionExpression[1,33] generator
      params[0]: Identifier[11,12] name="x"
      params[1]: Identifier[14,15] name="y"
      params[2]: Identifier[17,18] name="z"
      body: BlockStatement[20,33]
        body: ExpressionStatement[22,31]
          expression: YieldExpression[22,30] delegate
            argument: Identifier[29,30] name="x"
```

## prints {"mode":"beautify"}: code

```
(
  function* (x, y, z) {
    yield* x;
  }
);
```

## prints {"mode":"minify"}: code

```
(function*(x,y,z){yield*x});
```

## prints {"mode":"copy"}: code

```
(function*(x, y, z) { yield* x; })

```
