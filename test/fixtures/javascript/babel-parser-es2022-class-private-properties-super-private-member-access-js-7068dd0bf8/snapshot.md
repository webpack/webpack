## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] privateId[22,24|23,24]="x" ;[24,25] name[29,35] ([35,36] )[36,37] {[38,39] super[44,49] .[49,50] privateId[50,52|51,52]="x" ;[52,53] }[56,57] }[58,59] end=60
```

## parses: tree

```
undefined
```

## parses: errors

```
error[50,52]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (5:10)
```
