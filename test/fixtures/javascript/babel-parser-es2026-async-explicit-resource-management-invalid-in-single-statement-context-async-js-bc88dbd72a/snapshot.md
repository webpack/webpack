## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] while[23,28] ([29,30] num[30,31] )[31,32] name[33,38] name[39,44] name[45,46] =[47,48] name[49,52] ;[52,53] for[56,59] ([60,61] ;[61,62] ;[62,63] )[63,64] name[65,70] name[71,76] name[77,78] =[79,80] name[81,84] ;[84,85] do[88,90] name[91,96] name[97,102] name[103,104] =[105,106] name[107,110] ;[110,111] while[112,117] ([118,119] num[119,120] )[120,121] ;[121,122] if[125,127] ([128,129] num[129,130] )[130,131] name[132,137] name[138,143] name[144,145] =[146,147] name[148,151] ;[151,152] with[155,159] ([160,161] num[161,162] )[162,163] name[164,169] name[170,175] name[176,177] =[178,179] name[180,183] ;[183,184] name[187,192] :[192,193] name[194,199] name[200,205] name[206,207] =[208,209] name[210,213] ;[213,214] }[215,216] end=217
```

## parses: tree

```
undefined
```

## parses: errors

```
error[33,38]:unexpected-lexical-declaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration is not allowed in single-statement positions (2:12)
```
