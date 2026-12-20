## tokenizes: tokens

```
([0,1] name[1,6] function[7,15] ([16,17] )[17,18] {[19,20] name[21,26] name[27,28] ;[28,29] }[30,31] )[31,32] ;[32,33] name[34,35] ([35,36] name[36,41] ([42,43] name[43,44] )[44,45] =>[46,48] name[49,50] ,[50,51] name[52,57] function[58,66] name[67,72] ([72,73] )[73,74] {[75,76] }[76,77] )[77,78] ;[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: ExpressionStatement[0,33]
    expression: FunctionExpression[1,31] async
      body: BlockStatement[19,31]
        body: ExpressionStatement[21,29]
          expression: AwaitExpression[21,28]
            argument: Identifier[27,28] name="x"
  body[1]: ExpressionStatement[34,79]
    expression: CallExpression[34,78]
      callee: Identifier[34,35] name="f"
      arguments[0]: ArrowFunctionExpression[36,50] expression async
        params: Identifier[43,44] name="x"
        body: Identifier[49,50] name="x"
      arguments[1]: FunctionExpression[52,77] async
        id: Identifier[67,72] name="named"
        body: BlockStatement[75,77]
```

## prints {"mode":"beautify"}: code

```
(
  async function () {
    await x;
  }
);
f(async (x) => x, async function named() {});
```

## prints {"mode":"minify"}: code

```
(async function(){await x});f(async x=>x,async function named(){});
```

## prints {"mode":"copy"}: code

```
(async function () { await x; }); f(async (x) => x, async function named() {});
```
