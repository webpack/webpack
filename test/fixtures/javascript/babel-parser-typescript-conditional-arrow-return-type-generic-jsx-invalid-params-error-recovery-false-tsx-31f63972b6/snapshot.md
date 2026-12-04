## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] =>[6,8] </>/<=/>=[9,10] name[10,11] ,[11,12] </>/<=/>=[12,13] ([13,14] [[14,15] ([15,16] name[16,17] )[17,18] ][18,19] )[19,20] :[20,21] name[22,23] =>[24,26] name[27,28] :[29,30] name[31,32] ;[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
