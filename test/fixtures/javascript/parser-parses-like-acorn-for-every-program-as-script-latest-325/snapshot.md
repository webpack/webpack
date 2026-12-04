## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,21] =[22,23] super[24,29] ([29,30] )[30,31] }[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,29]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (1:24)
```
