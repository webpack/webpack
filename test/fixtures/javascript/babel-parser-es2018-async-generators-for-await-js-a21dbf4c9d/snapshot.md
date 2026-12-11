## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[23,26] name[27,32] ([33,34] name[34,37] name[38,39] name[40,42] name[43,44] )[44,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,48] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,48]
      body: ForOfStatement[23,46] await
        left: VariableDeclaration[34,39] kind="let"
          declarations: VariableDeclarator[38,39]
            id: Identifier[38,39] name="x"
        right: Identifier[43,44] name="y"
        body: EmptyStatement[45,46]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for await (let x of y) ;
}
```

## prints {"mode":"minify"}: code

```
async function f(){for await(let x of y);}
```

## prints {"mode":"copy"}: code

```
async function f() {
  for await (let x of y);
}

```
