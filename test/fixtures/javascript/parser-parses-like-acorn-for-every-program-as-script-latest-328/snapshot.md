## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,26] {[27,28] super[29,34] ([34,35] )[35,36] }[37,38] }[39,40] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[29,34]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (1:29)
```
