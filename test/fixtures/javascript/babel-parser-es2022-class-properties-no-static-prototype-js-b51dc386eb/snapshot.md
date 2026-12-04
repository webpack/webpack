## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] name[21,30] }[31,32] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,30]:static-prototype
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have a static field named 'prototype' (2:9)
```
