## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] name[5,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] =>[17,19] name[20,25] [[26,27] name[27,28] ,[28,29] name[30,31] ][31,32] ,[32,33] name[34,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: CallExpression[0,36]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: ArrowFunctionExpression[5,32] expression async
        params[0]: Identifier[11,12] name="x"
        params[1]: Identifier[14,15] name="y"
        body: AwaitExpression[20,32]
          argument: ArrayExpression[26,32]
            elements[0]: Identifier[27,28] name="x"
            elements[1]: Identifier[30,31] name="y"
      arguments[2]: Identifier[34,35] name="b"
```

## prints {"mode":"beautify"}: code

```
f(a, async (x, y) => await ([x, y]), b);
```

## prints {"mode":"minify"}: code

```
f(a,async(x,y)=>await([x,y]),b);
```

## prints {"mode":"copy"}: code

```
f(a, async(x, y) => await [x, y], b)
```
