## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] for[14,17] ([18,19] name[19,22] name[23,24] =[25,26] num[27,28] ;[28,29] name[30,31] </>/<=/>=[32,33] name[34,35] ;[35,36] name[37,38] _=[39,41] num[42,43] )[43,44] error[46,46]:invalid-or-unexpected-token end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
