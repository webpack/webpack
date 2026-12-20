## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[21,24] name[25,30] ([31,32] const[32,37] name[38,39] name[40,42] name[43,44] )[44,45] name[46,47] ;[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50] async
    id: Identifier[15,16] name="h"
    body: BlockStatement[19,50]
      body: ForOfStatement[21,48] await
        left: VariableDeclaration[32,39] kind="const"
          declarations: VariableDeclarator[38,39]
            id: Identifier[38,39] name="x"
        right: Identifier[43,44] name="y"
        body: ExpressionStatement[46,48]
          expression: Identifier[46,47] name="x"
```

## prints {"mode":"beautify"}: code

```
async function h() {
  for await (const x of y) x;
}
```

## prints {"mode":"minify"}: code

```
async function h(){for await(const x of y)x}
```

## prints {"mode":"copy"}: code

```
async function h() { for await (const x of y) x; }
```
