## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] name[17,18] =[19,20] do[21,23] {[24,25] name[26,31] num[32,33] }[34,35] )[35,36] {[37,38] }[38,39] name[40,45] function[46,54] name[55,56] ([56,57] name[57,58] =[59,60] do[61,63] {[64,65] name[66,67] =[68,69] name[70,75] do[76,78] {[79,80] num[81,82] }[83,84] ;[84,85] name[86,91] num[92,93] }[94,95] )[95,96] {[97,98] }[98,99] end=100
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,23]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:21)
```
