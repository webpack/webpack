## tokenizes: tokens

```
([0,1] name[1,2] :[2,3] name[3,4] )[4,5] ;[5,6] ([7,8] name[8,9] :[9,10] name[10,11] ,[11,12] name[12,13] :[13,14] name[14,15] )[15,16] ;[16,17] [[18,19] name[19,20] :[20,21] name[21,22] ][22,23] ;[23,24] [[25,26] name[26,27] :[27,28] name[28,29] ,[29,30] name[31,32] :[32,33] name[33,34] ][34,35] ;[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```
