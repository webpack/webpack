## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="a" :[14,15] name[16,22] ;[22,23] privateId[26,28|27,28]="b" ?[28,29] ;[29,30] privateId[33,35|34,35]="c" ?[35,36] :[36,37] name[38,44] ;[44,45] privateId[48,50|49,50]="d" !/~[50,51] :[51,52] name[53,60] ;[60,61] }[62,63] end=64
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:4)
```
