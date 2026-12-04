## tokenizes: tokens

```
name[0,7] var[8,11] name[12,13] !/~[13,14] :[14,15] name[16,22] =[23,24] num[25,26] ;[26,27] name[28,35] name[36,39] name[40,41] !/~[41,42] :[42,43] name[44,50] =[51,52] num[53,54] ;[54,55] name[56,63] const[64,69] name[70,71] !/~[71,72] :[72,73] name[74,80] =[81,82] num[83,84] ;[84,85] {[86,87] name[90,97] name[98,103] name[104,105] !/~[105,106] :[106,107] name[108,114] =[115,116] num[117,118] ;[118,119] name[122,129] name[130,135] name[136,141] name[142,144] !/~[144,145] :[145,146] name[147,153] =[154,155] num[156,157] ;[157,158] }[159,160] end=161
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
