## tokenizes: tokens

```
for[0,3] ([4,5] [[5,6] name[6,7] ,[7,8] name[9,10] ][10,11] name[12,14] name[15,16] )[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ForOfStatement[0,18]
    left: ArrayPattern[5,11]
      elements[0]: Identifier[6,7] name="p"
      elements[1]: Identifier[9,10] name="q"
    right: Identifier[15,16] name="r"
    body: EmptyStatement[17,18]
```

## prints {"mode":"beautify"}: code

```
for ([p, q] of r) ;
```

## prints {"mode":"minify"}: code

```
for([p,q]of r);
```

## prints {"mode":"copy"}: code

```
for ([p, q] of r);

```
