## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] try[16,19] {[20,21] name[22,26] .[26,27] name[27,32] ([32,33] ^[33,34] )[34,35] ;[35,36] }[37,38] catch[41,46] ([47,48] name[48,53] )[53,54] {[55,56] name[57,64] .[64,65] name[65,70] ([70,71] name[71,76] )[76,77] ;[77,78] }[79,80] finally[83,90] {[91,92] name[93,102] ([102,103] )[103,104] ;[104,105] }[106,107] }[108,109] end=110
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
