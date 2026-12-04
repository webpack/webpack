## tokenizes: tokens

```
class[0,5] name[6,13] extends[14,21] name[22,26] {[27,28] name[31,37] ([37,38] )[38,39] {[40,41] super[46,51] ([51,52] )[52,53] ;[53,54] }[57,58] }[59,60] end=61
```

## parses: tree

```
undefined
```

## parses: errors

```
error[46,51]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (3:4)
```
