## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] switch[16,22] ([23,24] name[24,30] )[30,31] {[32,33] case[38,42] num[43,44] :[44,45] ^[46,47] ^[47,48] ;[48,49] case[54,58] num[59,60] :[60,61] ^[62,63] ^[63,64] +/-[65,66] num[67,68] ;[68,69] default[74,81] :[81,82] ^[83,84] ^[84,85] +/-[86,87] num[88,90] ;[90,91] }[94,95] }[96,97] end=98
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
