## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,18]="of" name[19,21] name[22,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ForOfStatement[0,26]
    left: VariableDeclaration[5,18] kind="using"
      declarations: VariableDeclarator[11,18]
        id: Identifier[11,18] name="of"
    right: Identifier[22,24] name="of"
    body: EmptyStatement[25,26]
```

## prints {"mode":"beautify"}: code

```
for (using o\u0066 of of) ;
```

## prints {"mode":"minify"}: code

```
for(using o\u0066 of of);
```

## prints {"mode":"copy"}: code

```
for (using o\u0066 of of);

```
