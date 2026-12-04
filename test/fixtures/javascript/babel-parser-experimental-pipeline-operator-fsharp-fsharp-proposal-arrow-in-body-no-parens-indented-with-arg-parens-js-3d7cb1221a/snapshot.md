## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] name[7,8] |[11,12] </>/<=/>=[12,13] ([14,15] name[15,16] )[16,17] =>[18,20] name[21,22] +/-[23,24] num[25,26] |[29,30] </>/<=/>=[30,31] ([32,33] name[33,34] )[34,35] =>[36,38] name[39,40] *[41,42] num[43,44] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:3)
```
