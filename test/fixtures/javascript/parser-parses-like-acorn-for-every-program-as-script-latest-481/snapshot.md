## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[21,24] name[25,30] ([31,32] name[32,37] name[38,43] name[44,45] name[46,48] name[49,50] )[50,51] {[52,53] }[53,54] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: FunctionDeclaration[0,56] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,56]
      body: ForOfStatement[21,54] await
        left: VariableDeclaration[32,45] kind="await using"
          declarations: VariableDeclarator[44,45]
            id: Identifier[44,45] name="x"
        right: Identifier[49,50] name="y"
        body: BlockStatement[52,54]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for await (await using x of y) {}
}
```

## prints {"mode":"minify"}: code

```
async function f(){for await(await using x of y){}}
```

## prints {"mode":"copy"}: code

```
async function f() { for await (await using x of y) {} }
```
