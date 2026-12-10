## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] var[19,22] name[23,28] }[29,30] }[31,32] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,28]:await-binding-identifier-in-static-block
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use await in class static initialization block (1:23)
```
