## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[23,26] ([27,28] name[28,33] name[34,39] name[40,41] name[42,44] name[45,46] )[46,47] ;[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,50] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,50]
      body: ForOfStatement[23,48]
        left: VariableDeclaration[28,41] kind="await using"
          declarations: VariableDeclarator[40,41]
            id: Identifier[40,41] name="x"
        right: Identifier[45,46] name="y"
        body: EmptyStatement[47,48]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for (await using x of y) ;
}
```

## prints {"mode":"minify"}: code

```
async function f(){for(await using x of y);}
```

## prints {"mode":"copy"}: code

```
async function f() {
  for (await using x of y);
}

```
