## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,11] name[12,14] name[15,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ForOfStatement[0,20]
    left: VariableDeclaration[5,11] kind="let"
      declarations: VariableDeclarator[9,11]
        id: Identifier[9,11] name="of"
    right: Identifier[15,18] name="xyz"
    body: EmptyStatement[19,20]
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
for(let of of xyz);
```
