## tokenizes: tokens

```
name[0,7] name[8,17] name[18,19] {[20,21] export[24,30] const[31,36] name[37,45] =[46,47] name[48,49] [[49,50] name[50,53] +/-[54,55] name[56,60] ][60,61] ;[61,62] export[65,71] const[72,77] name[78,95] =[96,97] num[98,99] +/-[100,101] num[102,103] ;[103,104] export[107,113] const[114,119] name[120,125] =[126,127] regexp[128,131|129,130]=/1/ ;[131,132] export[135,141] const[142,147] name[148,157] =[158,159] name[160,169] ;[169,170] export[173,179] const[180,185] name[186,190] =[191,192] null[193,197] ;[197,198] export[201,207] const[208,213] name[214,234] =[235,236] name[237,247] ;[247,248] export[251,257] const[258,263] name[264,277] =[278,279] ([280,281] num[281,283] )[283,284] ;[284,285] }[286,287] end=288
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
