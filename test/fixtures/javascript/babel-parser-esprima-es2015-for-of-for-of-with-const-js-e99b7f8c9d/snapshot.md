## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,12] name[13,15] name[16,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ForOfStatement[0,22]
    left: VariableDeclaration[5,12] kind="const"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="y"
    right: Identifier[16,20] name="list"
    body: EmptyStatement[21,22]
```

## prints {"mode":"beautify"}: code

```
for (const y of list) ;
```

## prints {"mode":"minify"}: code

```
for(const y of list);
```

## prints {"mode":"copy"}: code

```
for (const y of list);

```
