## tokenizes: tokens

```
class[0,5] name[6,13] extends[14,21] name[22,26] {[27,28] name[31,37] {[38,39] super[44,49] ([49,50] )[50,51] ;[51,52] super[57,62] .[62,63] name[63,71] ;[71,72] }[75,76] }[77,78] end=79
```

## parses: tree

```
undefined
```

## parses: errors

```
error[44,49]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (3:4)
```
