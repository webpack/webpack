## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] string[16,27|17,26]="prototype" ([27,28] )[28,29] {[29,30] }[30,31] }[31,32] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,27]:static-prototype
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes may not have a static property named prototype (1:16)
```
