## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" =[17,18] num[19,20] ;[20,21] name[24,28] ([28,29] )[29,30] {[31,32] ([37,38] privateId[38,40|39,40]="x" )[40,41] in[42,44] {[45,46] }[46,47] ;[47,48] }[51,52] }[53,54] end=55
```

## parses: tree

```
undefined
```

## parses: errors

```
error[40,41]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (4:7)
```
