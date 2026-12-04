## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] !/~[13,14] :[14,15] name[16,22] =[23,24] num[25,26] ;[26,27] privateId[30,32|31,32]="x" !/~[32,33] :[33,34] name[35,41] =[42,43] num[44,45] ;[45,46] name[49,57] name[58,59] !/~[59,60] :[60,61] name[62,68] =[69,70] num[71,72] ;[72,73] name[76,84] privateId[85,87|86,87]="a" !/~[87,88] :[88,89] name[90,96] =[97,98] num[99,100] ;[100,101] }[102,103] end=104
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:3)
```
