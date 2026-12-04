## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] num[13,14] |[15,16] </>/<=/>=[16,17] ^[18,19] ^[19,20] ;[20,21] name[22,23] </>/<=/>=[24,26] num[27,29] ;[29,30] name[31,32] ++/--[32,34] )[34,35] name[38,41] =[42,43] name[44,47] +/-[48,49] name[50,51] ;[51,52] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:16)
```
