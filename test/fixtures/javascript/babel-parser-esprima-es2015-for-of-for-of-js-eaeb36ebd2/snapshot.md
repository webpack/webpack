## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] name[7,9] name[10,11] )[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ForOfStatement[0,13]
    left: Identifier[5,6] name="p"
    right: Identifier[10,11] name="q"
    body: EmptyStatement[12,13]
```

## prints {"mode":"beautify"}: code

```
for (p of q) ;
```

## prints {"mode":"minify"}: code

```
for(p of q);
```

## prints {"mode":"copy"}: code

```
for (p of q);

```
