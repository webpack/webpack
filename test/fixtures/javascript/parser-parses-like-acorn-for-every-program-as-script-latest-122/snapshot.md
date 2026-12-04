## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,22|11,22]="constructor" ;[22,23] }[24,25] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,22]:constructor-class-private-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have an element named '#constructor' (1:10)
```
