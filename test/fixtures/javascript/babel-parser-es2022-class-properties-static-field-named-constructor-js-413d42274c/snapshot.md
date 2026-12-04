## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[16,22] name[23,34] ;[34,35] }[36,37] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,34]:constructor-class-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have a field named 'constructor' (2:11)
```
