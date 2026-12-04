## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,26|22,25]="./x" )[26,27] .[27,28] this[28,32] ;[32,33] name[34,37] name[38,39] :[39,40] import[41,47] ([47,48] string[48,53|49,52]="./y" )[53,54] .[54,55] this[55,59] ;[59,60] name[61,64] name[65,66] :[66,67] import[68,74] ([74,75] string[75,79|76,78]="/z" )[79,80] .[80,81] this[81,85] </>/<=/>=[85,86] this[86,90] </>/<=/>=[90,91] ;[91,92] end=93
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
