## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] super[36,41] .[41,42] name[42,43] ;[43,44] }[45,46] }[47,48] class[49,54] name[55,56] {[57,58] name[59,60] ([60,61] )[61,62] {[63,64] super[65,70] ([70,71] )[71,72] ;[72,73] }[74,75] }[76,77] end=77
```

## parses: tree

```
undefined
```

## parses: errors

```
error[65,70]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (1:65)
```
