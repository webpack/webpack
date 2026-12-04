## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] num[17,18] ;[18,19] name[22,23] ([23,24] )[24,25] {[26,27] name[32,35] name[36,37] ;[37,38] ([43,44] {[44,45] privateId[46,48|47,48]="x" :[48,49] name[50,51] }[52,53] =[54,55] this[56,60] )[60,61] ;[61,62] }[65,66] }[67,68] end=69
```

## parses: tree

```
undefined
```

## parses: errors

```
error[46,48]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (5:7)
```
