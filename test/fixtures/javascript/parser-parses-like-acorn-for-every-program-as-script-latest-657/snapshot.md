## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[21,24] name[25,30] ([31,32] name[32,37] name[38,39] in[40,42] name[43,44] )[44,45] {[46,47] }[47,48] }[49,50] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[40,42]:for-in-using
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration is not allowed in for-in loops (1:40)
```
