## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] string[17,28|18,27]="prototype" ([28,29] )[29,30] {[31,32] }[32,33] }[34,35] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,28]:static-prototype
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes may not have a static property named prototype (1:17)
```
