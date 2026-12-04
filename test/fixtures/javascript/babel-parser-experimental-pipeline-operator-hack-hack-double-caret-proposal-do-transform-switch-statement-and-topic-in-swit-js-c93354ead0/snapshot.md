## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] switch[16,22] ([23,24] ^[24,25] ^[25,26] )[26,27] {[28,29] case[34,38] num[39,40] :[40,41] num[42,44] ;[44,45] case[50,54] num[55,56] :[56,57] num[58,60] ;[60,61] default[66,73] :[73,74] num[75,77] ;[77,78] }[81,82] }[83,84] end=85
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
