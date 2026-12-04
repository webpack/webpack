## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] num[17,18] ;[18,19] name[22,23] ([23,24] )[24,25] {[26,27] const[32,37] {[38,39] name[39,40] :[40,41] {[42,43] privateId[44,46|45,46]="x" :[46,47] [[48,49] name[49,50] ][50,51] }[52,53] ,[53,54] name[55,56] :[56,57] [[58,59] ...[59,62] {[62,63] privateId[64,66|65,66]="x" :[66,67] name[68,69] }[70,71] ][71,72] }[72,73] =[74,75] this[76,80] ;[80,81] }[84,85] }[86,87] end=88
```

## parses: tree

```
undefined
```

## parses: errors

```
error[44,46]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (4:16)
```
