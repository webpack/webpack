## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] name[19,28] ;[28,29] }[30,31] }[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,28]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use arguments in class static initialization block (1:19)
```
