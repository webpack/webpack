## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] name[19,24] ;[24,25] }[26,27] }[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,24]:await-binding-identifier-in-static-block
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use await in class static initialization block (1:19)
```
