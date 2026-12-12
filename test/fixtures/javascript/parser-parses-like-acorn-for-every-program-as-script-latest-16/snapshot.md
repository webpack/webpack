## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,28] ;[28,29] for[30,33] name[34,39] ([40,41] const[41,46] name[47,48] name[49,51] name[52,53] )[53,54] {[55,56] }[56,57] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59] async
    id: Identifier[15,16] name="h"
    body: BlockStatement[19,59]
      body[0]: ExpressionStatement[21,29]
        expression: AwaitExpression[21,28]
          argument: Identifier[27,28] name="x"
      body[1]: ForOfStatement[30,57] await
        left: VariableDeclaration[41,48] kind="const"
          declarations: VariableDeclarator[47,48]
            id: Identifier[47,48] name="y"
        right: Identifier[52,53] name="z"
        body: BlockStatement[55,57]
```

## prints {"mode":"beautify"}: code

```
async function h() {
  await x;
  for await (const y of z) {}
}
```

## prints {"mode":"minify"}: code

```
async function h(){await x;for await(const y of z){}}
```

## prints {"mode":"copy"}: code

```
async function h() { await x; for await (const y of z) {} }
```
