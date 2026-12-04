## tokenizes: tokens

```
export[5,11] default[12,19] name[20,25] function[26,34] name[35,42] ([45,46] )[46,47] {[48,49] }[49,50] ;[50,51] export[56,62] const[63,68] name[69,70] =[71,72] string[73,76|74,75]="1" ;[76,77] export[82,88] default[89,96] name[97,98] ;[98,99] export[104,110] default[111,118] function[119,127] name[128,136] ([136,137] )[137,138] {[139,140] }[140,141] ;[141,142] export[147,153] default[154,161] function[162,170] ([170,171] )[171,172] {[173,174] }[174,175] ;[175,176] export[181,187] default[188,195] class[196,201] name[202,211] {[212,213] comment[213,222|215,220|213,215]/* }[222,223] ;[223,224] export[229,235] default[236,243] class[244,249] {[250,251] }[251,252] export[257,263] default[264,271] function[272,280] *[280,281] name[282,303] ([303,304] )[304,305] {[305,306] comment[306,315|308,313|306,308]/* }[315,316] ;[316,317] export[322,328] default[329,336] function[337,345] *[345,346] ([347,348] )[348,349] {[351,352] }[352,353] ;[353,354] const[359,364] name[365,370] =[371,372] num[373,374] export[379,385] default[386,393] name[394,399] function[405,413] name[414,415] ([415,416] )[416,417] {[418,419] }[419,420] const[426,431] name[432,440] =[441,442] num[443,444] export[449,455] default[456,463] name[464,472] function[478,486] name[487,499] =[500,501] {[502,503] }[503,504] ;[504,505] export[510,516] default[517,524] name[525,537] ;[537,538] end=541
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[89,96]:duplicate-default-export warning[111,118]:duplicate-default-export warning[154,161]:duplicate-default-export warning[188,195]:duplicate-default-export warning[236,243]:duplicate-default-export warning[264,271]:duplicate-default-export warning[329,336]:duplicate-default-export warning[386,393]:duplicate-default-export warning[456,463]:duplicate-default-export error[500,501]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (4:11)
```
