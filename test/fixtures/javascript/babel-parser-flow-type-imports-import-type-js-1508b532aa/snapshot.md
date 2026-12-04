## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] name[17,21] string[22,27|23,26]="foo" ;[27,28] import[29,35] name[36,40] {[41,42] name[42,48] }[48,49] name[50,54] string[55,60|56,59]="foo" ;[60,61] import[62,68] name[69,73] name[74,78] ,[78,79] {[80,81] name[81,87] }[87,88] name[89,93] string[94,99|95,98]="foo" ;[99,100] import[101,107] name[108,112] name[113,120] name[121,125] string[126,131|127,130]="foo" ;[131,132] import[133,139] name[140,144] {[145,146] name[147,154] }[155,156] name[157,161] string[162,167|163,166]="foo" ;[167,168] import[169,175] name[176,180] {[181,182] name[183,187] ,[187,188] name[189,193] }[194,195] name[196,200] string[201,206|202,205]="baz" ;[206,207] import[208,214] name[215,219] name[220,224] string[225,230|226,229]="foo" ;[230,231] import[232,238] typeof[239,245] name[246,250] name[251,255] string[256,261|257,260]="bar" ;[261,262] import[263,269] typeof[270,276] name[277,284] name[285,289] string[290,295|291,294]="foo" ;[295,296] import[297,303] typeof[304,310] {[311,312] name[313,320] }[321,322] name[323,327] string[328,333|329,332]="foo" ;[333,334] import[335,341] typeof[342,348] {[349,350] name[351,354] name[355,357] name[358,362] }[363,364] name[365,369] string[370,375|371,374]="baz" ;[375,376] import[377,383] typeof[384,390] *[391,392] name[393,395] name[396,399] name[400,404] string[405,410|406,409]="foo" ;[410,411] import[412,418] typeof[419,425] *[426,427] name[428,430] name[431,438] name[439,443] string[444,449|445,448]="foo" ;[449,450] end=451
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
