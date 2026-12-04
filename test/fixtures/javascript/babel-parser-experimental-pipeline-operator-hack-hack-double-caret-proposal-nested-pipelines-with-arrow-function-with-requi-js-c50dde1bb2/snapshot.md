## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ([5,6] name[6,7] =>[8,10] ^[11,12] ^[12,13] |[14,15] </>/<=/>=[15,16] name[17,18] ([18,19] ^[19,20] ^[20,21] ,[21,22] name[23,24] )[24,25] |[26,27] </>/<=/>=[27,28] ^[29,30] ^[30,31] </>/<=/>=[32,33] num[34,35] )[35,36] end=37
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
