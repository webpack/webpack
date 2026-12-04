## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] num[17,18] ;[18,19] name[22,23] ([23,24] )[24,25] {[26,27] const[32,37] {[38,39] privateId[39,41|40,41]="x" :[41,42] name[43,45] ,[45,46] privateId[47,49|48,49]="x" :[49,50] name[51,53] =[54,55] name[56,58] }[59,60] =[61,62] this[63,67] ;[67,68] }[71,72] }[73,74] end=75
```

## parses: tree

```
undefined
```

## parses: errors

```
error[39,41]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (4:11)
```
