## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ([5,6] name[6,7] =>[8,10] %[11,12] |[13,14] </>/<=/>=[14,15] name[16,17] ([17,18] %[18,19] ,[19,20] name[21,22] )[22,23] |[24,25] </>/<=/>=[25,26] %[27,28] </>/<=/>=[29,30] num[31,32] )[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
