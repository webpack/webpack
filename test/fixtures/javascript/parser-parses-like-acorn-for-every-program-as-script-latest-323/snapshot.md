## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] class[36,41] name[42,43] {[44,45] name[46,57] ([57,58] )[58,59] {[60,61] super[62,67] ([67,68] )[68,69] }[70,71] }[72,73] }[74,75] }[76,77] end=77
```

## parses: tree

```
undefined
```

## parses: errors

```
error[62,67]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (1:62)
```
