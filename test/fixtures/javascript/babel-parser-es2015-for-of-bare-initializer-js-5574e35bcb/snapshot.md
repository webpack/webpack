## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] for[7,10] ([11,12] name[12,13] =[14,15] num[16,17] name[18,20] {[21,22] }[22,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (2:5)
```
