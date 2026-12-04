## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] =[16,17] function[18,26] name[27,29] ([29,30] )[30,31] {[32,33] super[38,43] .[43,44] name[44,45] ([45,46] )[46,47] ;[47,48] }[51,52] }[53,54] end=55
```

## parses: tree

```
undefined
```

## parses: errors

```
error[38,43]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (3:4)
```
