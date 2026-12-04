## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] name[13,14] =[15,16] name[17,22] *[22,23] name[24,29] )[29,30] {[31,32] }[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,22]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:17)
```
