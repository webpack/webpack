## tokenizes: tokens

```
while[0,5] ([6,7] num[7,8] )[8,9] {[10,11] class[14,19] name[20,21] {[22,23] name[28,34] name[35,38] ([38,39] )[39,40] {[41,42] }[42,43] name[48,54] {[55,56] continue[63,71] ;[71,72] }[77,78] }[81,82] }[83,84] end=85
```

## parses: tree

```
undefined
```

## parses: errors

```
error[63,71]:illegal-break-continue
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unsyntactic continue (5:6)
```
