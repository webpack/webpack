## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ([5,6] name[6,7] =>[8,10] ^[11,12] ^[12,13] |[14,15] </>/<=/>=[15,16] name[17,18] +/-[19,20] num[21,22] )[22,23] end=24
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
