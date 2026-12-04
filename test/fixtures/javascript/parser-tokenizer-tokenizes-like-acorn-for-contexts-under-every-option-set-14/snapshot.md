## tokenizes: tokens

```
name[0,1] =>[2,4] {[5,6] }[6,7] regexp[8,12|9,11]=/re/ ;[12,13] ;[14,15] {[16,17] }[17,18] regexp[19,23|20,22]=/re/ ;[23,24] if[25,27] ([28,29] name[29,30] )[30,31] {[32,33] }[33,34] regexp[35,39|36,38]=/re/ ;[39,40] else[41,45] {[46,47] }[47,48] regexp[49,53|50,52]=/re/ end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
