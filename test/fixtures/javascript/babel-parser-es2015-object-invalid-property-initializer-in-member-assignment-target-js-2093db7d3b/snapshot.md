## tokenizes: tokens

```
[[0,1] {[1,2] name[2,3] =[3,4] num[4,5] }[5,6] ][6,7] .[7,8] name[8,9] =[10,11] num[12,13] ;[13,14] ([15,16] {[16,17] name[17,18] =[18,19] num[19,20] }[20,21] .[21,22] name[22,23] =[24,25] num[26,27] )[27,28] ;[28,29] [[30,31] {[31,32] name[32,33] =[33,34] num[34,35] }[35,36] ][36,37] ([37,38] name[38,39] )[39,40] =[41,42] num[43,44] ;[44,45] [[46,47] {[47,48] name[48,49] =[49,50] num[50,51] }[51,52] ][52,53] .[53,54] name[54,55] _=[56,58] num[59,60] ;[60,61] [[62,63] {[63,64] name[64,65] =[65,66] num[66,67] }[67,68] ][68,69] .[69,70] name[70,71] _=[72,75] num[76,77] ;[77,78] end=79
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
