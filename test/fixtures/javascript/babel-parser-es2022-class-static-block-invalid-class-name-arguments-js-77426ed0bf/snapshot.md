## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] {[19,20] class[25,30] name[31,40] {[41,42] }[42,43] }[46,47] }[48,49] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[31,40]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use arguments in class static initialization block (3:10)
```
