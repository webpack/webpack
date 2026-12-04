## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] }[9,10] class[11,16] name[17,18] extends[19,26] name[27,28] {[29,30] name[33,39] name[40,43] ([43,44] )[44,45] {[46,47] }[47,48] name[51,57] {[58,59] super[64,69] ([69,70] )[70,71] ;[71,72] }[75,76] }[77,78] end=79
```

## parses: tree

```
undefined
```

## parses: errors

```
error[64,69]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (5:4)
```
