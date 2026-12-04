## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ([7,8] )[8,9] {[10,11] super[12,17] ([17,18] )[18,19] }[20,21] }[22,23] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,17]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (1:12)
```
