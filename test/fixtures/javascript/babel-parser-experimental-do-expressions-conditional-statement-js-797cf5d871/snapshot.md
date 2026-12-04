## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] do[8,10] {[11,12] if[15,17] ([18,19] name[19,22] ([22,23] )[23,24] )[24,25] {[26,27] name[28,29] ([29,30] )[30,31] }[32,33] else[36,40] if[41,43] ([44,45] name[45,48] ([48,49] )[49,50] )[50,51] {[52,53] name[54,55] ([55,56] )[56,57] }[58,59] else[62,66] {[67,68] name[69,70] ([70,71] )[71,72] }[73,74] }[75,76] ;[76,77] end=77
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
