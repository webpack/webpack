## tokenizes: tokens

```
name[0,1] :[1,2] while[3,8] ([9,10] true[10,14] )[14,15] {[16,17] ([18,19] function[19,27] ([28,29] )[29,30] {[31,32] break[33,38] ;[38,39] }[40,41] )[41,42] ;[42,43] }[44,45] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[33,38]:illegal-break-continue
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unsyntactic break (1:33)
```
