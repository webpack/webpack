## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] {[19,20] return[25,31] num[32,33] ;[33,34] }[37,38] }[39,40] end=41
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,31]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (3:4)
```
