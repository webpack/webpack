## tokenizes: tokens

```
var[0,3] {[4,5] }[5,6] /[7,8] num[9,10] ;[10,11] const[12,17] {[18,19] }[19,20] /[21,22] num[23,24] ;[24,25] name[26,27] {[28,29] }[29,30] /[31,32] num[33,34] ;[34,35] {[36,37] {[38,39] }[39,40] regexp[41,45|42,44]=/re/ }[46,47] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,6]:declaration-missing-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Complex binding patterns require an initialization value (1:6)
```
