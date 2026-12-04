## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] ([20,21] privateId[21,23|22,23]="a" )[23,24] in[25,27] this[28,32] }[33,34] }[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:23)
```
