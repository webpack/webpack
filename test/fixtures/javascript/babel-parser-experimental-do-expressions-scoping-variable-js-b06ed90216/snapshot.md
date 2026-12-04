## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] do[8,10] {[11,12] name[15,18] name[19,22] =[23,24] name[25,26] ([26,27] )[27,28] ;[28,29] name[32,35] *[36,37] name[38,41] +/-[42,43] num[44,45] }[46,47] ;[47,48] end=48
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
