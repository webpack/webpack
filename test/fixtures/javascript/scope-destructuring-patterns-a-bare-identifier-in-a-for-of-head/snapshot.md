## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] name[7,9] name[10,11] )[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ForOfStatement[0,13]
    left: Identifier[5,6] name="a"
    right: Identifier[10,11] name="b"
    body: EmptyStatement[12,13]
```

## prints {"mode":"beautify"}: code

```
for (a of b) ;
```

## prints {"mode":"minify"}: code

```
for(a of b);
```

## prints {"mode":"copy"}: code

```
for (a of b);
```
