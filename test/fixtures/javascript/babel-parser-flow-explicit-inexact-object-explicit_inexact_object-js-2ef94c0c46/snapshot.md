## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,12] name[13,14] =[15,16] {[17,18] ...[18,21] }[21,22] ;[22,23] name[24,28] name[29,30] =[31,32] {[33,34] name[34,35] :[35,36] name[37,43] ,[43,44] ...[45,48] }[48,49] ;[49,50] name[51,55] name[56,57] =[58,59] {[60,61] name[61,62] :[62,63] name[64,70] ,[70,71] ...[72,75] name[75,76] ,[76,77] ...[78,81] name[81,82] }[82,83] ;[83,84] end=85
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:5)
```
