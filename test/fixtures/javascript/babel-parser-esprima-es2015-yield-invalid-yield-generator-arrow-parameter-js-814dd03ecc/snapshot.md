## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[13,14] ([15,16] name[16,21] )[21,22] =>[23,25] num[26,28] }[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,21]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:16)
```
