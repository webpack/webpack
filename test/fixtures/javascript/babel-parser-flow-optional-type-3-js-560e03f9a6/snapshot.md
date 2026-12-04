## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] name[11,12] ?[12,13] ,[13,14] name[15,16] ?[16,17] :[17,18] name[18,24] =[25,26] {[27,28] }[28,29] )[29,30] =>[31,33] {[34,35] }[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:13)
```
