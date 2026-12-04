## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] name[8,13] do[14,16] {[17,18] if[21,23] ([24,25] name[25,28] ([28,29] )[29,30] )[30,31] {[32,33] name[34,35] ([35,36] )[36,37] }[38,39] else[42,46] if[47,49] ([50,51] name[51,54] ([54,55] )[55,56] )[56,57] {[58,59] name[60,61] ([61,62] )[62,63] }[64,65] else[68,72] {[73,74] name[75,76] ([76,77] )[77,78] }[79,80] }[81,82] ;[82,83] end=84
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
