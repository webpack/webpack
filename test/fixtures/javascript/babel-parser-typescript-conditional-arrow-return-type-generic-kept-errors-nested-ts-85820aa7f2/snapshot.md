## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] </>/<=/>=[8,9] name[9,10] </>/<=/>=[10,11] ([11,12] name[12,13] )[13,14] :[14,15] name[16,17] =>[18,20] {[21,22] name[23,26] name[27,28] ;[28,29] name[30,33] name[34,35] ;[35,36] }[37,38] :[39,40] name[41,42] ;[42,43] end=44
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
