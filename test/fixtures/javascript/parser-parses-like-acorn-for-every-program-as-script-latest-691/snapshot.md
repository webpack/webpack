## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] for[20,23] ([24,25] privateId[25,27|26,27]="a" in[28,30] this[31,35] ;[35,36] ;[36,37] )[37,38] {[39,40] }[40,41] }[42,43] }[44,45] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,27]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:25)
```
