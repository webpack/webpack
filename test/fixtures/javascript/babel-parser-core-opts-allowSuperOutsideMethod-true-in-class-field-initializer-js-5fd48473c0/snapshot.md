## tokenizes: tokens

```
class[0,5] name[6,13] extends[14,21] name[22,26] {[27,28] name[31,39] =[40,41] super[42,47] ([47,48] )[48,49] ;[49,50] }[51,52] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[42,47]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (2:13)
```
