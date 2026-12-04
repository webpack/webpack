## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] {[19,20] this[25,29] .[29,30] name[30,33] =[34,35] name[36,45] ;[45,46] }[49,50] }[51,52] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[36,45]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use arguments in class static initialization block (3:15)
```
