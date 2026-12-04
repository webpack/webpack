## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] {[13,14] break[15,20] name[21,22] ;[22,23] }[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,20]:illegal-break-continue
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unsyntactic break (1:15)
```
