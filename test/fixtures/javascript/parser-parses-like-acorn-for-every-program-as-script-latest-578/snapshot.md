## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,28] =[29,30] num[31,32] }[33,34] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,28]:constructor-class-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have a field named 'constructor' (1:17)
```
