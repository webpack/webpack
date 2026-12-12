## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] =[14,15] num[16,17] ;[17,18] ;[18,19] )[19,20] break[21,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ForStatement[0,27]
    init: VariableDeclaration[5,17] kind="using"
      declarations: VariableDeclarator[11,17]
        id: Identifier[11,13] name="of"
        init: Literal[16,17] value=1 raw="1"
    body: BreakStatement[21,27]
```

## prints {"mode":"beautify"}: code

```
for (using of = 1; ;) break;
```

## prints {"mode":"minify"}: code

```
for(using of=1;;)break;
```

## prints {"mode":"copy"}: code

```
for (using of = 1;;) break;
```
