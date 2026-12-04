## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] return[16,22] ([23,24] name[24,29] =[30,31] name[32,37] num[38,39] )[39,40] =>[41,43] name[44,49] ;[49,50] }[51,52] end=52
```

## parses: tree

```
undefined
```

## parses: errors

```
error[32,37]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:32)
```
