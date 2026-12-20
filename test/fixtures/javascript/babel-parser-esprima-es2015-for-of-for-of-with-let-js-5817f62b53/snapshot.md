## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] name[11,13] name[14,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ForOfStatement[0,20]
    left: VariableDeclaration[5,10] kind="let"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="z"
    right: Identifier[14,18] name="list"
    body: EmptyStatement[19,20]
```

## prints {"mode":"beautify"}: code

```
for (let z of list) ;
```

## prints {"mode":"minify"}: code

```
for(let z of list);
```

## prints {"mode":"copy"}: code

```
for (let z of list);

```
