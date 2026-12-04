## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] </>/<=/>=[8,9] name[9,10] ,[10,11] </>/<=/>=[11,12] ([12,13] name[13,17] )[17,18] :[18,19] name[20,21] =>[22,24] name[25,26] :[27,28] name[29,30] :[31,32] name[33,34] ;[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
