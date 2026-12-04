## tokenizes: tokens

```
name[0,1] </>/<=/>=[1,2] name[2,3] </>/<=/>=[3,4] ([4,5] )[5,6] ;[6,7] new[8,11] name[12,13] </>/<=/>=[13,14] name[14,15] </>/<=/>=[15,16] ([16,17] )[17,18] ;[18,19] name[20,24] name[25,26] =[27,28] name[29,30] </>/<=/>=[30,31] name[31,32] </>/<=/>=[32,33] ;[33,34] end=34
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
