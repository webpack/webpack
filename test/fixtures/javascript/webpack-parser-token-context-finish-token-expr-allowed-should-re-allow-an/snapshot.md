## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] name[7,9] regexp[10,15|11,13|14,15]=/re/g )[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ForOfStatement[0,17]
    left: Identifier[5,6] name="x"
    right: Literal[10,15] raw="/re/g"
    body: EmptyStatement[16,17]
```

## prints {"mode":"beautify"}: code

```
for (x of /re/g) ;
```

## prints {"mode":"minify"}: code

```
for(x of/re/g);
```

## prints {"mode":"copy"}: code

```
for (x of /re/g);
```
