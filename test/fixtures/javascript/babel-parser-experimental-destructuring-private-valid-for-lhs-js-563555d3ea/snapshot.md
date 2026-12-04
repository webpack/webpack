## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] num[17,18] ;[18,19] name[22,23] ([23,24] )[24,25] {[26,27] name[32,35] name[36,37] ;[37,38] for[43,46] ([47,48] {[48,49] privateId[49,51|50,51]="x" :[51,52] name[53,54] }[54,55] name[56,58] [[59,60] this[60,64] ][64,65] )[65,66] ;[66,67] }[70,71] }[72,73] end=74
```

## parses: tree

```
undefined
```

## parses: errors

```
error[49,51]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (5:10)
```
