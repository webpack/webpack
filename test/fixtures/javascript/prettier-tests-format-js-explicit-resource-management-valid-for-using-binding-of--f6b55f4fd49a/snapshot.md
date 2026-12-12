## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[23,26] ([27,28] name[28,33] name[34,39] name[40,42] name[43,45] name[46,48] )[48,49] ;[49,50] for[53,56] name[57,62] ([63,64] name[64,69] name[70,75] name[76,78] name[79,81] name[82,84] )[84,85] ;[85,86] }[87,88] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: FunctionDeclaration[0,88] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,88]
      body[0]: ForOfStatement[23,50]
        left: VariableDeclaration[28,42] kind="await using"
          declarations: VariableDeclarator[40,42]
            id: Identifier[40,42] name="of"
        right: Identifier[46,48] name="of"
        body: EmptyStatement[49,50]
      body[1]: ForOfStatement[53,86] await
        left: VariableDeclaration[64,78] kind="await using"
          declarations: VariableDeclarator[76,78]
            id: Identifier[76,78] name="of"
        right: Identifier[82,84] name="of"
        body: EmptyStatement[85,86]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for (await using of of of) ;
  for await (await using of of of) ;
}
```

## prints {"mode":"minify"}: code

```
async function f(){for(await using of of of);for await(await using of of of);}
```

## prints {"mode":"copy"}: code

```
async function f() {
  for (await using of of of);
  for await (await using of of of);
}

```
