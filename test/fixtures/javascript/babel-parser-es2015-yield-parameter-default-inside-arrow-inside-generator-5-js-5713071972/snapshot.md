## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] name[20,21] =[22,23] ([24,25] name[25,30] )[30,31] =>[32,34] {[35,36] }[36,37] )[37,38] =>[39,41] {[42,43] }[43,44] ;[44,45] }[46,47] end=47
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
throws: Yield expression cannot be a default value (2:8)
```
