## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] name[30,36] {[37,38] return[43,49] this[50,54] ;[54,55] }[58,59] }[60,61] end=62
```

## parses: tree

```
undefined
```

## parses: errors

```
error[43,49]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (4:4)
```
