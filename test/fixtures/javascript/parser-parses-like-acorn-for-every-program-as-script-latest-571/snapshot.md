## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] string[10,23|11,22]="constructor" =[24,25] num[26,27] }[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,23]:constructor-class-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have a field named 'constructor' (1:10)
```
