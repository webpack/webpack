## tokenizes: tokens

```
[[0,1] {[1,2] name[2,3] =[3,4] num[4,5] }[5,6] .[6,7] name[7,8] ][8,9] =[10,11] num[12,13] ;[13,14] ([15,16] {[16,17] name[17,18] :[18,19] {[20,21] name[21,22] =[22,23] num[23,24] }[24,25] .[25,26] name[26,27] }[27,28] =[29,30] num[31,32] )[32,33] ;[33,34] [[35,36] {[36,37] name[37,38] =[38,39] num[39,40] }[40,41] ,[41,42] {[43,44] name[44,45] =[45,46] num[46,47] }[47,48] .[48,49] name[49,50] ][50,51] =[52,53] num[54,55] ;[55,56] ([57,58] name[58,59] =[60,61] [[62,63] {[63,64] name[64,65] =[65,66] num[66,67] }[67,68] ][68,69] .[69,70] name[70,71] =[72,73] num[74,75] )[75,76] =>[77,79] num[80,81] ;[81,82] [[83,84] {[84,85] name[85,86] =[86,87] num[87,88] }[88,89] .[89,90] name[90,91] =[92,93] num[94,95] ][95,96] =[97,98] num[99,100] ;[100,101] end=102
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:invalid-cover-initialized-name
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:3)
```
