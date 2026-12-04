## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] try[16,19] {[20,21] name[22,26] .[26,27] name[27,32] ([32,33] name[33,41] )[41,42] ;[42,43] }[44,45] catch[48,53] ([54,55] name[55,60] )[60,61] {[62,63] name[64,71] .[71,72] name[72,77] ([77,78] name[78,83] )[83,84] ;[84,85] }[86,87] finally[90,97] {[98,99] name[100,109] ([109,110] ^[110,111] ^[111,112] )[112,113] ;[113,114] }[115,116] }[117,118] end=119
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
