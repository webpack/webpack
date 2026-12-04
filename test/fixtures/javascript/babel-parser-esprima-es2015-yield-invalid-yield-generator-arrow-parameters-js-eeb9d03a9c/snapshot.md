## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[13,14] ([15,16] name[16,17] ,[17,18] name[19,20] ,[20,21] name[22,23] ,[23,24] name[25,30] )[30,31] =>[32,34] num[35,37] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,30]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:25)
```
