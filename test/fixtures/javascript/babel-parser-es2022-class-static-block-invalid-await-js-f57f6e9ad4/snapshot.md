## tokenizes: tokens

```
name[0,5] function[6,14] name[15,18] ([18,19] )[19,20] {[21,22] class[25,30] name[31,32] {[33,34] name[39,45] name[46,49] ([49,50] )[50,51] {[52,53] }[53,54] name[59,65] {[66,67] name[74,79] num[80,82] ;[82,83] }[88,89] }[92,93] }[94,95] end=96
```

## parses: tree

```
undefined
```

## parses: errors

```
error[74,79]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use await in class static initialization block (5:6)
```
