## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] import[9,15] ([15,16] num[16,17] )[17,18] ;[18,19] name[20,24] name[25,26] =[27,28] import[29,35] ([35,36] `[36,37] template[37,40] `[40,41] )[41,42] ;[42,43] name[44,48] name[49,50] =[51,52] import[53,59] ([59,60] name[60,61] )[61,62] ;[62,63] end=64
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
