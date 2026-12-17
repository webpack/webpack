## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] ([29,30] name[30,35] ([36,37] )[37,38] =>[39,41] {[42,43] }[43,44] )[44,45] ;[45,46] name[49,54] ([55,56] name[56,61] name[62,63] =>[64,66] {[67,68] }[68,69] )[69,70] ;[70,71] }[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: FunctionDeclaration[0,73] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,73]
      body[0]: ExpressionStatement[23,46]
        expression: AwaitExpression[23,45]
          argument: ArrowFunctionExpression[30,44] async
            body: BlockStatement[42,44]
      body[1]: ExpressionStatement[49,71]
        expression: AwaitExpression[49,70]
          argument: ArrowFunctionExpression[56,69] async
            params: Identifier[62,63] name="x"
            body: BlockStatement[67,69]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await (async () => {});
  await (async (x) => {});
}
```

## prints {"mode":"minify"}: code

```
async function f(){await(async()=>{});await(async x=>{})}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await (async () => {});
  await (async x => {});
}

```
