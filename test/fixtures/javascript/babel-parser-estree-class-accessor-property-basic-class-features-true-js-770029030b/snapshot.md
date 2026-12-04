## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,20] name[21,24] ;[24,25] name[28,36] name[37,40] =[41,42] num[43,44] ;[44,45] name[48,56] privateId[57,61|58,61]="qux" ;[61,62] }[63,64] end=65
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:11)
```
