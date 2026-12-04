## tokenizes: tokens

```
([0,1] name[1,2] ?[2,3] :[3,4] name[5,11] )[11,12] :[12,13] name[14,17] =>[18,20] name[21,22] ;[22,23] ([24,25] ([25,26] name[26,27] ?[27,28] )[28,29] =>[30,32] name[33,34] +/-[35,36] num[37,38] )[38,39] ([39,40] )[40,41] ;[41,42] end=43
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
