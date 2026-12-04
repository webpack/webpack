## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] {[12,13] switch[16,22] ([22,23] num[23,24] )[24,25] {[26,27] case[32,36] num[37,38] :[38,39] {[46,47] }[47,48] name[55,60] name[61,66] name[67,68] =[69,70] name[71,74] ([74,75] )[75,76] ;[76,77] default[82,89] :[89,90] {[97,98] }[98,99] name[106,111] name[112,117] name[118,119] =[120,121] name[122,125] ([125,126] )[126,127] ;[127,128] }[131,132] }[133,134] end=135
```

## parses: tree

```
undefined
```

## parses: errors

```
error[55,60]:unexpected-using-declaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration cannot appear in the top level when source type is `script` or in the bare case statement (5:6)
```
