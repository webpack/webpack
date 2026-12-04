## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,21] =[22,23] num[24,25] }[26,27] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,21]:constructor-class-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have a field named 'constructor' (1:10)
```
