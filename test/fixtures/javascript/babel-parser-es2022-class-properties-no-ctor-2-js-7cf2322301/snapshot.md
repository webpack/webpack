## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,25] *[28,29] name[29,30] ([30,31] )[31,32] {[32,33] }[33,34] }[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,25]:constructor-class-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have a field named 'constructor' (2:2)
```
