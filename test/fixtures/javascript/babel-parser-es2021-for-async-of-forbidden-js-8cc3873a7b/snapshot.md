## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] name[14,15] )[15,16] ;[16,17] name[19,24] ([25,26] )[26,27] =>[28,30] {[31,32] for[35,38] ([39,40] name[40,45] name[46,48] name[49,50] )[50,51] ;[51,52] }[53,54] end=55
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
