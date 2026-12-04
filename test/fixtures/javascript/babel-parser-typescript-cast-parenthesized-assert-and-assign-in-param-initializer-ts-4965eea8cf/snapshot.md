## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] ([5,6] name[6,7] name[8,10] name[11,14] )[14,15] =[16,17] num[18,19] )[19,20] =>[21,23] {[24,25] }[25,26] ;[26,27] ([28,29] name[29,30] =[31,32] ([33,34] name[34,35] !/~[35,36] )[36,37] =[38,39] num[40,41] )[41,42] =>[43,45] {[46,47] }[47,48] ;[48,49] function[50,58] name[59,60] ([60,61] name[61,62] =[63,64] ([65,66] name[66,67] name[68,77] name[78,81] )[81,82] =[83,84] num[85,86] )[86,87] {[88,89] }[89,90] end=91
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
