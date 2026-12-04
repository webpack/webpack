## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] while[14,19] ([20,21] name[21,22] </>/<=/>=[23,24] ^[25,26] )[26,27] name[28,29] _=[30,32] num[33,34] ;[34,35] }[36,37] end=38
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
