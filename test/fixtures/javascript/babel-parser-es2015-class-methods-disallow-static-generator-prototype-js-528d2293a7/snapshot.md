## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] *[19,20] name[20,29] ([29,30] )[30,31] {[32,33] }[33,34] }[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,29]:static-prototype
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes may not have a static property named prototype (2:10)
```
