## tokenizes: tokens

```
num[0,1] |[2,3] </>/<=/>=[3,4] name[5,6] ([6,7] %[7,8] )[8,9] |[10,11] </>/<=/>=[11,12] name[13,14] ([14,15] %[15,16] )[16,17] ;[17,18] end=19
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
