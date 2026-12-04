## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] if[14,16] ([17,18] ^[18,19] ^[19,20] )[20,21] num[22,23] ;[23,24] else[25,29] num[30,31] ;[31,32] }[33,34] end=35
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
