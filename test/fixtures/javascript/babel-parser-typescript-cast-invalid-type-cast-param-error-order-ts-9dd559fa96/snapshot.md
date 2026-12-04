## tokenizes: tokens

```
([0,1] name[1,2] name[3,5] name[6,7] )[7,8] =>[9,11] {[12,13] with[14,18] ([19,20] name[20,21] )[21,22] {[23,24] }[24,25] }[26,27] ;[27,28] ([29,30] [[30,31] ([31,32] name[32,33] name[34,36] name[37,38] )[38,39] ][39,40] =[41,42] num[43,44] ,[44,45] ([46,47] name[47,48] .[48,49] name[49,50] )[50,51] )[51,52] =>[53,55] {[56,57] }[57,58] ;[58,59] end=60
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,5]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
