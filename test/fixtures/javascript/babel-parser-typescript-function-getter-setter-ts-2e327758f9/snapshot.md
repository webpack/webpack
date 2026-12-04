## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[14,17] name[18,19] ([19,20] this[20,24] :[24,25] {[26,27] }[27,28] )[28,29] {[30,31] }[31,32] }[33,34] ;[34,35] const[36,41] name[42,43] =[44,45] {[46,47] name[50,53] name[54,55] ([55,56] this[56,60] :[60,61] {[62,63] }[63,64] ,[64,65] name[66,71] )[71,72] {[73,74] }[74,75] }[76,77] ;[77,78] end=78
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,24]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'this' (2:8)
```
