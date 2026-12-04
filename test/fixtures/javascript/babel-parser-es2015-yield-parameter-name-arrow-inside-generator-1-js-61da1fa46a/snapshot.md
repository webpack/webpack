## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] name[20,25] )[25,26] =>[27,29] {[30,31] }[31,32] ;[32,33] }[34,35] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,25]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (2:3)
```
