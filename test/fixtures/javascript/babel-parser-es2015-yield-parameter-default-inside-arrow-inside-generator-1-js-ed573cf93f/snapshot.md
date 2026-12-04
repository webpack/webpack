## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] name[20,21] =[22,23] name[24,29] )[29,30] =>[31,33] {[34,35] }[35,36] ;[36,37] }[38,39] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,29]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (2:7)
```
