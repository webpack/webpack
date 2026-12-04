## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] num[17,18] ;[18,19] privateId[22,24|23,24]="p" =[25,26] name[27,32] ([33,34] {[34,35] privateId[36,38|37,38]="x" :[38,39] name[40,41] }[42,43] )[43,44] =>[45,47] {[48,49] }[49,50] }[51,52] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[36,38]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:16)
```
