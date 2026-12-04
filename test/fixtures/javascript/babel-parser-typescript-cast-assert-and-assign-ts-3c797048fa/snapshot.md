## tokenizes: tokens

```
([0,1] name[1,2] name[3,5] name[6,12] )[12,13] =[14,15] num[16,18] ;[18,19] ([20,21] {[21,22] name[23,24] :[24,25] ([26,27] name[27,28] name[29,31] name[32,35] )[35,36] =[37,38] num[39,43] }[44,45] =[46,47] name[48,49] )[49,50] ;[50,51] end=52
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
