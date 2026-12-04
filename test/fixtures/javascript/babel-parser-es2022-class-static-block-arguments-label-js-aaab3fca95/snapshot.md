## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] {[19,20] name[25,34] :[34,35] for[36,39] ([40,41] ;[41,42] ;[42,43] )[43,44] break[45,50] name[51,60] ;[60,61] name[66,75] :[75,76] for[77,80] ([81,82] ;[82,83] ;[83,84] )[84,85] continue[86,94] name[95,104] ;[104,105] name[110,119] :[119,120] num[121,122] ;[122,123] }[126,127] }[128,129] end=130
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,34]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use arguments in class static initialization block (3:4)
```
