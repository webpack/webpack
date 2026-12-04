## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[14,15] ([15,16] this[16,20] :[21,22] name[23,29] ,[29,30] name[31,32] :[33,34] name[35,41] ,[41,42] name[43,44] :[45,46] name[47,53] )[53,54] {[55,56] }[56,57] name[62,63] ([63,64] this[64,68] :[69,70] name[71,77] ,[77,78] ...[79,82] name[82,83] )[83,84] {[85,86] }[86,87] name[92,93] ([93,94] this[94,98] :[99,100] name[101,107] )[107,108] {[109,110] }[110,111] name[116,117] </>/<=/>=[117,118] name[118,119] </>/<=/>=[119,120] ([120,121] this[121,125] :[126,127] name[128,129] )[129,130] {[131,132] }[132,133] }[134,135] end=136
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,20]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'this' (2:6)
```
