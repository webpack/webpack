## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] ([16,17] name[17,18] =[19,20] name[21,26] )[26,27] =>[28,30] name[31,32] }[33,34] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,26]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:21)
```
