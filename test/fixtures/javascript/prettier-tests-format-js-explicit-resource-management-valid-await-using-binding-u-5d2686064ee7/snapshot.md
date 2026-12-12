## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[35,40] =[41,42] name[43,45] ;[45,46] for[49,52] ([53,54] name[54,59] name[60,65] name[66,71] name[72,74] name[75,77] )[77,78] ;[78,79] }[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: FunctionDeclaration[0,81] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,81]
      body[0]: VariableDeclaration[23,46] kind="await using"
        declarations: VariableDeclarator[35,45]
          id: Identifier[35,40] name="using"
          init: Identifier[43,45] name="of"
      body[1]: ForOfStatement[49,79]
        left: VariableDeclaration[54,71] kind="await using"
          declarations: VariableDeclarator[66,71]
            id: Identifier[66,71] name="using"
        right: Identifier[75,77] name="of"
        body: EmptyStatement[78,79]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using using = of;
  for (await using using of of) ;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using using=of;for(await using using of of);}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using using = of;
  for (await using using of of);
}

```
