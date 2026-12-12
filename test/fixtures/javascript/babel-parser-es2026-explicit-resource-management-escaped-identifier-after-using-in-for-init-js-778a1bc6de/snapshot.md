## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,19]="ofa" =[20,21] name[22,23] ;[23,24] ;[24,25] )[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ForStatement[0,27]
    init: VariableDeclaration[5,23] kind="using"
      declarations: VariableDeclarator[11,23]
        id: Identifier[11,19] name="ofa"
        init: Identifier[22,23] name="x"
    body: EmptyStatement[26,27]
```

## prints {"mode":"beautify"}: code

```
for (using ofa = x; ;) ;
```

## prints {"mode":"minify"}: code

```
for(using ofa=x;;);
```

## prints {"mode":"copy"}: code

```
for (using of\u{61} = x;;);

```
