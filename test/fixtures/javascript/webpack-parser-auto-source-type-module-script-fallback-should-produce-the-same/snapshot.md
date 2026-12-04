## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] if[11,13] ([14,15] name[15,16] )[16,17] return[18,24] ;[24,25] name[26,32] .[32,33] name[33,40] =[41,42] name[43,44] ;[44,45] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,24]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (2:7)
```
