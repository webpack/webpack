## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] name[8,9] ?[10,11] name[12,13] ?[14,15] ([16,17] name[17,18] =[19,20] num[21,22] )[22,23] :[24,25] name[26,27] =>[28,30] num[31,32] :[33,34] ([35,36] name[36,37] =[38,39] num[40,41] )[41,42] :[43,44] name[45,46] =>[47,49] num[50,51] ;[51,52] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[43,44]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:43)
```
