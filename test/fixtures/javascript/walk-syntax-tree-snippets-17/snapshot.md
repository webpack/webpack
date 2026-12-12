## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] *[16,17] ([18,19] )[19,20] {[21,22] name[23,28] *[28,29] name[30,31] ;[31,32] }[33,34] ;[34,35] name[36,41] function[42,50] name[51,52] ([52,53] )[53,54] {[55,56] name[57,62] name[63,64] ;[64,65] for[66,69] name[70,75] ([76,77] const[77,82] name[83,84] name[85,87] name[88,89] )[89,90] ;[90,91] }[92,93] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="var"
    declarations: VariableDeclarator[4,34]
      id: Identifier[4,5] name="g"
      init: FunctionExpression[8,34] generator
        body: BlockStatement[21,34]
          body: ExpressionStatement[23,32]
            expression: YieldExpression[23,31] delegate
              argument: Identifier[30,31] name="a"
  body[1]: FunctionDeclaration[36,93] async
    id: Identifier[51,52] name="h"
    body: BlockStatement[55,93]
      body[0]: ExpressionStatement[57,65]
        expression: AwaitExpression[57,64]
          argument: Identifier[63,64] name="a"
      body[1]: ForOfStatement[66,91] await
        left: VariableDeclaration[77,84] kind="const"
          declarations: VariableDeclarator[83,84]
            id: Identifier[83,84] name="z"
        right: Identifier[88,89] name="b"
        body: EmptyStatement[90,91]
```

## prints {"mode":"beautify"}: code

```
var g =
  function*() {
    yield* a;
  };
async function h() {
  await a;
  for await (const z of b) ;
}
```

## prints {"mode":"minify"}: code

```
var g=function*(){yield*a};async function h(){await a;for await(const z of b);}
```

## prints {"mode":"copy"}: code

```
var g = function* () { yield* a; }; async function h() { await a; for await (const z of b); }
```
