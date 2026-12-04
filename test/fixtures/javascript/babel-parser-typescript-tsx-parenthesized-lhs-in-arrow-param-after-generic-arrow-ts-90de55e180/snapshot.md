## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] </>/<=/>=[5,6] name[6,7] ,[7,8] </>/<=/>=[8,9] ([9,10] name[10,11] )[11,12] =>[13,15] name[16,17] ,[17,18] [[19,20] ([20,21] name[21,22] )[22,23] ][23,24] =[25,26] num[27,28] )[28,29] =>[30,32] {[33,34] }[34,35] ;[35,36] end=37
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
