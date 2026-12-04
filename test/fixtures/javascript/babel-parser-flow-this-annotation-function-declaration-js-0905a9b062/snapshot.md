## tokenizes: tokens

```
function[0,8] name[9,12] ([13,14] this[14,18] :[19,20] name[21,27] ,[27,28] name[29,30] :[31,32] name[33,39] ,[39,40] name[41,42] )[42,43] {[44,45] }[45,46] function[48,56] name[57,60] ([61,62] this[62,66] :[67,68] name[69,75] )[75,76] {[77,78] }[78,79] function[81,89] name[90,93] ([94,95] this[95,99] :[100,101] name[102,108] ,[108,109] ...[110,113] name[113,114] )[114,115] {[116,117] }[117,118] function[120,128] name[129,132] </>/<=/>=[132,133] name[133,134] </>/<=/>=[134,135] ([136,137] this[137,141] :[142,143] name[144,145] )[145,146] {[147,148] }[148,149] end=150
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,18]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'this' (1:14)
```
