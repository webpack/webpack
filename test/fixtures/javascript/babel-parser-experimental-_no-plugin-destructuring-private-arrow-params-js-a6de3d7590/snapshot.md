## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] num[17,18] ;[18,19] privateId[22,24|23,24]="p" =[25,26] ([27,28] {[28,29] privateId[30,32|31,32]="x" :[32,33] name[34,35] }[36,37] )[37,38] =>[39,41] {[42,43] }[43,44] }[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[30,32]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:10)
```
