## tokenizes: tokens

```
name[0,3] function[4,12] name[13,14] ([14,15] )[15,16] {[17,18] }[18,19] name[20,23] class[24,29] name[30,31] {[32,33] }[33,34] name[35,38] var[39,42] name[43,44] ;[44,45] name[46,49] while[50,55] ([56,57] num[57,58] )[58,59] ;[59,60] end=61
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,12]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'function' (2:0)
```
