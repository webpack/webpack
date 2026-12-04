## tokenizes: tokens

```
switch[0,6] ([7,8] num[8,9] )[9,10] {[11,12] default[15,22] :[22,23] {[24,25] class[30,35] name[36,37] {[38,39] name[46,52] name[53,56] ([56,57] )[57,58] {[59,60] }[60,61] name[68,74] {[75,76] break[85,90] ;[90,91] }[98,99] }[104,105] }[108,109] }[110,111] end=112
```

## parses: tree

```
undefined
```

## parses: errors

```
error[85,90]:illegal-break-continue
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unsyntactic break (6:8)
```
