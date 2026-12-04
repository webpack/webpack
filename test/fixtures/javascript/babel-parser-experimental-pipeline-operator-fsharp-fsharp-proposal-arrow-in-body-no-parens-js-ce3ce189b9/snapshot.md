## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] |[7,8] </>/<=/>=[8,9] name[10,11] =>[12,14] name[15,16] +/-[17,18] num[19,20] |[21,22] </>/<=/>=[22,23] name[24,25] =>[26,28] name[29,30] *[31,32] num[33,34] end=35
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
