## tokenizes: tokens

```
function[0,8] *[8,9] name[10,13] ([13,14] )[14,15] {[16,17] class[20,25] name[26,27] {[28,29] name[34,40] name[41,44] ([44,45] )[45,46] {[47,48] }[48,49] name[54,60] {[61,62] name[69,74] num[75,77] ;[77,78] }[83,84] }[87,88] }[89,90] end=91
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[69,74]:unexpected-reserved-word error[75,77]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (5:6)
```
