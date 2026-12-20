## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] [[9,10] name[10,11] ,[11,12] name[13,14] ][14,15] name[16,18] name[19,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ForOfStatement[0,22]
    left: VariableDeclaration[5,15] kind="let"
      declarations: VariableDeclarator[9,15]
        id: ArrayPattern[9,15]
          elements[0]: Identifier[10,11] name="p"
          elements[1]: Identifier[13,14] name="q"
    right: Identifier[19,20] name="r"
    body: EmptyStatement[21,22]
```

## prints {"mode":"beautify"}: code

```
for (let [p, q] of r) ;
```

## prints {"mode":"minify"}: code

```
for(let[p,q]of r);
```

## prints {"mode":"copy"}: code

```
for (let [p, q] of r);

```
