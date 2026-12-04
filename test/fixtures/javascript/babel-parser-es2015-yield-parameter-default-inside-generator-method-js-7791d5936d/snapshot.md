## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,10] ([10,11] name[11,12] =[13,14] name[15,20] )[20,21] {[22,23] }[23,24] }[25,26] )[26,27] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,20]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:15)
```
