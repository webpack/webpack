## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] ([14,15] )[15,16] {[17,18] super[18,23] ([23,24] )[24,25] }[25,26] }[27,28] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,23]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (2:8)
```
