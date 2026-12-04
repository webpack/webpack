## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] </>/<=/>=[8,9] name[9,10] </>/<=/>=[10,11] ([11,12] name[12,13] ,[13,14] name[15,16] )[16,17] :[17,18] name[19,20] =>[21,23] name[24,25] :[26,27] name[28,29] ;[29,30] end=31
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
