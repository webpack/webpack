## tokenizes: tokens

```
name[0,7] name[8,17] name[18,19] {[20,21] name[24,27] ([27,28] [[28,29] ][29,30] ?[30,31] )[31,32] :[32,33] void[34,38] ;[38,39] name[42,45] ([45,46] {[46,47] }[47,48] ,[48,49] [[50,51] ][51,52] ?[52,53] )[53,54] :[54,55] name[56,59] ;[59,60] name[63,66] ([66,67] name[67,68] :[68,69] name[70,76] ,[76,77] name[78,79] :[79,80] name[81,87] ,[87,88] [[89,90] ][90,91] ?[91,92] )[92,93] :[93,94] void[95,99] ;[99,100] }[101,102] end=103
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
