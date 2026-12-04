## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] |[7,8] </>/<=/>=[8,9] name[10,13] ([13,14] name[14,15] =[16,17] num[18,19] |[20,21] </>/<=/>=[21,22] name[23,26] )[26,27] ;[27,28] end=29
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
