## tokenizes: tokens

```
name[0,8] class[9,14] name[15,18] {[19,20] name[23,30] name[31,39] name[40,45] :[45,46] name[47,53] ;[53,54] name[57,64] name[65,73] privateId[74,76|75,76]="p" :[76,77] name[78,81] ;[81,82] name[86,94] name[95,96] !/~[96,97] ;[97,98] name[101,109] name[110,118] privateId[119,121|120,121]="s" ;[121,122] name[125,133] privateId[134,136|135,136]="d" ?[136,137] ;[137,138] name[141,149] name[150,158] name[159,160] =[161,162] num[163,164] ;[164,165] name[168,176] name[177,185] name[186,187] ;[187,188] }[189,190] name[192,199] class[200,205] name[206,207] {[208,209] name[212,220] name[221,222] =[223,224] num[225,226] ;[226,227] privateId[230,232|231,232]="y" =[233,234] num[235,236] ;[236,237] }[238,239] end=240
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
