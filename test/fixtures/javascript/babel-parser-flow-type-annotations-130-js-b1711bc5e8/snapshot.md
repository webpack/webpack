## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] :[12,13] |[14,15] num[16,17] |[18,19] num[20,21] ,[21,22] name[23,24] :[24,25] &[26,27] num[28,29] &[30,31] num[32,33] )[33,34] :[34,35] name[36,42] {[43,44] }[44,45] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
