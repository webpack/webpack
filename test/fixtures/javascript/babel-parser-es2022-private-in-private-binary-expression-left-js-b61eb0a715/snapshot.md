## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" =[17,18] num[19,20] ;[20,21] name[24,28] ([28,29] )[29,30] {[31,32] privateId[37,39|38,39]="x" +/-[40,41] num[42,43] ;[43,44] }[47,48] }[49,50] end=51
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
