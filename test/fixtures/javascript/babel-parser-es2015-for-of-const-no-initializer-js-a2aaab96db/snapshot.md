## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,12] name[13,15] name[16,17] )[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ForOfStatement[0,19]
    left: VariableDeclaration[5,12] kind="const"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="x"
    right: Identifier[16,17] name="y"
    body: EmptyStatement[18,19]
```

## prints {"mode":"beautify"}: code

```
for (const x of y) ;
```

## prints {"mode":"minify"}: code

```
for(const x of y);
```

## prints {"mode":"copy"}: code

```
for (const x of y);

```
