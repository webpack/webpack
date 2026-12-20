## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] continue[15,23] name[24,25] ;[25,26] }[27,28] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,23]:illegal-break-continue
```

## prints {"mode":"beautify"}: code

```
throws: Unsyntactic continue (1:15)
```
