## tokenizes: tokens

```
name[0,1] ?[2,3] ([4,5] {[5,6] name[7,8] }[9,10] )[10,11] =>[12,14] {[15,16] }[16,17] :[18,19] name[20,21] ;[21,22] name[23,24] ?[25,26] name[27,32] ([33,34] ...[34,37] name[37,38] )[38,39] =>[40,42] {[43,44] }[44,45] :[46,47] name[48,49] ;[49,50] name[51,52] ?[53,54] ([55,56] {[56,57] name[58,59] }[60,61] )[61,62] :[62,63] name[64,65] =>[66,68] {[69,70] }[70,71] :[72,73] name[74,75] ;[75,76] end=77
```

## parses: tree

```
undefined
```

## parses: errors

```
error[72,73]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:21)
```
