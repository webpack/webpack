## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] for[18,21] ([22,23] name[23,26] name[27,28] =[29,30] name[31,36] in[37,39] name[40,41] )[41,42] ;[42,43] }[44,45] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,26]:for-in-of-loop-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: for-in loop variable declaration may not have an initializer (2:7)
```
