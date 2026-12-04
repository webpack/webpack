## tokenizes: tokens

```
name[0,7] class[8,13] name[14,15] {[16,17] name[20,23] name[24,25] ([25,26] )[26,27] :[27,28] name[29,35] ;[35,36] name[39,42] name[43,44] ([44,45] name[45,46] :[46,47] name[48,54] )[54,55] :[55,56] void[57,61] ;[61,62] name[65,68] string[69,72|70,71]="c" ([72,73] )[73,74] :[74,75] name[76,82] ;[82,83] name[86,89] string[90,93|91,92]="d" ([93,94] name[94,95] :[95,96] name[97,103] )[103,104] :[104,105] void[106,110] ;[110,111] name[114,117] num[118,119] ([119,120] )[120,121] :[121,122] name[123,129] ;[129,130] name[133,136] num[137,138] ([138,139] name[139,140] :[140,141] name[142,148] )[148,149] :[149,150] void[151,155] ;[155,156] }[157,158] end=159
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
