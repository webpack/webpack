## tokenizes: tokens

```
var[0,3] {[4,5] this[6,10] }[11,12] =[13,14] {[15,16] }[16,17] ;[17,18] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,10]:unexpected-keyword
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected keyword 'this' (1:6)
```
