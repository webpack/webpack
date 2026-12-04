## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] return[19,25] ;[25,26] }[27,28] }[29,30] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,25]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:19)
```
