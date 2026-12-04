## tokenizes: tokens

```
[[0,1] {[1,2] name[3,4] :[4,5] void[6,10] }[11,12] .[12,13] name[13,14] ][14,15] =[16,17] num[18,19] ;[19,20] [[21,22] [[22,23] void[23,27] ][27,28] .[28,29] name[29,30] ][30,31] =[32,33] num[34,35] ;[35,36] ([37,38] {[38,39] name[40,41] :[41,42] [[43,44] void[44,48] ][48,49] .[49,50] name[50,51] }[52,53] =[54,55] num[56,57] )[57,58] ;[58,59] for[60,63] ([64,65] [[65,66] void[66,70] ][70,71] .[71,72] name[72,73] name[74,76] [[77,78] ][78,79] )[79,80] ;[80,81] end=82
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:11)
```
