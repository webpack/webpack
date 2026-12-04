## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] name[20,21] =[22,23] ([24,25] privateId[25,27|26,27]="a" )[27,28] in[29,31] this[32,36] }[37,38] }[39,40] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[27,28]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:27)
```
