## tokenizes: tokens

```
for[0,3] ([4,5] ;[6,7] ;[7,8] )[9,10] {[11,12] continue[15,23] name[24,27] ;[27,28] }[29,30] end=31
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
throws: Unsyntactic continue (2:2)
```
