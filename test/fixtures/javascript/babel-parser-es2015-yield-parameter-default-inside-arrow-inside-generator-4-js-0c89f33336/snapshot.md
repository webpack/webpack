## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] name[20,21] ,[21,22] name[23,24] =[25,26] num[27,28] ,[28,29] name[30,31] =[32,33] name[34,39] )[39,40] =>[41,43] {[44,45] }[45,46] ;[46,47] }[48,49] end=49
```

## parses: tree

```
undefined
```

## parses: errors

```
error[34,39]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (2:17)
```
