## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,21] ([21,22] )[22,23] {[24,25] super[26,31] ([31,32] )[32,33] }[34,35] }[36,37] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,31]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (1:26)
```
