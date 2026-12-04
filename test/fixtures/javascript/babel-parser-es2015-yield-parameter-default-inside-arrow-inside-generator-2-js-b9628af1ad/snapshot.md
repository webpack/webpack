## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] name[20,21] =[22,23] num[24,25] +/-[26,27] name[28,29] .[29,30] name[30,31] ([31,32] name[32,37] )[37,38] **[39,41] num[42,43] )[43,44] =>[45,47] {[48,49] }[49,50] ;[50,51] }[52,53] end=53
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
throws: Yield expression cannot be a default value (2:15)
```
