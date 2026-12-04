## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,26|15,26]="constructor" ([26,27] )[27,28] {[29,30] }[30,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,26]:constructor-class-private-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have an element named '#constructor' (2:2)
```
