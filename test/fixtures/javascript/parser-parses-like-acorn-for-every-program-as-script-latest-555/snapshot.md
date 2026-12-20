## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[21,24] name[25,30] ([31,32] name[32,35] name[36,37] name[38,40] name[41,42] )[42,43] {[44,45] }[45,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,48]
      body: ForOfStatement[21,46] await
        left: VariableDeclaration[32,37] kind="let"
          declarations: VariableDeclarator[36,37]
            id: Identifier[36,37] name="x"
        right: Identifier[41,42] name="y"
        body: BlockStatement[44,46]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for await (let x of y) {}
}
```

## prints {"mode":"minify"}: code

```
async function f(){for await(let x of y){}}
```

## prints {"mode":"copy"}: code

```
async function f() { for await (let x of y) {} }
```
