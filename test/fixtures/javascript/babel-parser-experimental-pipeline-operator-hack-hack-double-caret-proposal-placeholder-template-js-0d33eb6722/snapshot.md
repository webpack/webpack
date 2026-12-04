## tokenizes: tokens

```
^[0,1] ^[1,2] ^[2,3] ^[3,4] name[4,12] ^[12,13] ^[13,14] ^[14,15] ^[15,16] ([16,17] num[17,18] ,[18,19] ^[20,21] ^[21,22] ^[22,23] ^[23,24] name[24,29] ^[29,30] ^[30,31] ^[31,32] ^[32,33] )[33,34] ;[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
