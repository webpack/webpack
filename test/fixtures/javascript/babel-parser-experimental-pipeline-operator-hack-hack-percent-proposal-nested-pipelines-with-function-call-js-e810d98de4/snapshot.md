## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ([5,6] %[6,7] |[8,9] </>/<=/>=[9,10] name[11,12] ([12,13] %[13,14] ,[14,15] name[16,17] )[17,18] )[18,19] end=20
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
