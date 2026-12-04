## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] do[14,16] name[17,18] _=[19,21] ^[22,23] ^[23,24] ;[24,25] while[26,31] ([32,33] name[33,34] </>/<=/>=[35,36] num[37,39] )[39,40] ;[40,41] }[42,43] end=44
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
