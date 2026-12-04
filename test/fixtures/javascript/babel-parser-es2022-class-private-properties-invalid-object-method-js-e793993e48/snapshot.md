## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="p" =[15,16] ([17,18] {[18,19] privateId[20,22|21,22]="x" ([22,23] )[23,24] {[25,26] }[26,27] }[28,29] )[29,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:10)
```
