## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,12] name[13,14] =[15,16] {[17,18] ...[19,22] ,[22,23] }[24,25] ;[25,26] name[27,31] name[32,33] =[34,35] {[36,37] ...[38,41] ;[41,42] }[43,44] ;[44,45] name[46,50] name[51,52] =[53,54] {[55,56] name[59,60] :[60,61] name[62,68] ,[68,69] ...[72,75] ,[75,76] }[77,78] ;[78,79] name[80,84] name[85,86] =[87,88] {[89,90] name[93,94] :[94,95] name[96,102] ;[102,103] ...[106,109] ;[109,110] }[111,112] ;[112,113] end=114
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
