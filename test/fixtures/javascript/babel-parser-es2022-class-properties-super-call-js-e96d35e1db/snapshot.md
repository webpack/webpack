## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[22,33] ([33,34] )[34,35] {[36,37] class[42,47] name[48,49] extends[50,57] name[58,59] {[60,61] name[68,71] =[72,73] super[74,79] ([79,80] )[80,81] ;[81,82] }[87,88] }[91,92] }[93,94] end=94
```

## parses: tree

```
undefined
```

## parses: errors

```
error[74,79]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (4:12)
```
