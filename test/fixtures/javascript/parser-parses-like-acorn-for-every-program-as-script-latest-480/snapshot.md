## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[21,24] name[25,30] ([31,32] name[32,37] name[38,39] name[40,42] name[43,44] )[44,45] {[46,47] }[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,50]
      body: ForOfStatement[21,48] await
        left: VariableDeclaration[32,39] kind="using"
          declarations: VariableDeclarator[38,39]
            id: Identifier[38,39] name="x"
        right: Identifier[43,44] name="y"
        body: BlockStatement[46,48]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for await (using x of y) {}
}
```

## prints {"mode":"minify"}: code

```
async function f(){for await(using x of y){}}
```

## prints {"mode":"copy"}: code

```
async function f() { for await (using x of y) {} }
```
